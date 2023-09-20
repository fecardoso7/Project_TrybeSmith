import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import bcryptUtil from '../../../src/utils/bcrypt.util';
import app from '../../../src/app';
import UserModel from '../../../src/database/models/user.model';
import userMock from '../../mocks/user.mocks';

chai.use(chaiHttp);

describe('POST /login', function () { 
  // Restore sinon stubs before each test.
  beforeEach(function () {
    sinon.restore();
  });

  it('Returns 400 if username is not sent', async function () {
    // Send a request without a username.
    const response = await chai.request(app).post('/login').send(userMock.bodyWithoutUsername);
    
    // Expect the response status to be 400 (Bad Request).
    expect(response.status).to.be.equal(400);
    
    // Expect the response body to contain an error message.
    expect(response.body).to.deep.equal({ message: '"username" and "password" are required' });
  });

  it('Returns 400 if password is not sent', async function () {
    // Send a request without a password.
    const response = await chai.request(app).post('/login').send(userMock.bodyWithoutPassword);
    
    // Expect the response status to be 400 (Bad Request).
    expect(response.status).to.be.equal(400);
    
    // Expect the response body to contain an error message.
    expect(response.body).to.deep.equal({ message: '"username" and "password" are required' });
  });

  it('Returns 401 if the username does not exist in the database', async function () {
    // Stub the UserModel's findOne method to return null (user not found).
    sinon.stub(UserModel, 'findOne').resolves(null);

    // Send a request with complete user data.
    const response = await chai.request(app).post('/login').send(userMock.bodyComplete);
    
    // Expect the response status to be 401 (Unauthorized).
    expect(response.status).to.be.equal(401);
    
    // Expect the response body to contain an error message.
    expect(response.body).to.deep.equal({ message: 'Username or password invalid' });
  });

  it('Returns 401 if the username exists but the password is incorrect', async function () {
    // Stub the UserModel's findOne method to return a user with an incorrect password.
    sinon.stub(UserModel, 'findOne').resolves(UserModel.build({
      username: 'userTeste',
      vocation: 'Guerreiro',
      level: 10,
      password: bcryptUtil.hash('456'),
    }));

    // Send a request with complete user data.
    const response = await chai.request(app).post('/login').send(userMock.bodyComplete); 
    
    // Expect the response status to be 401 (Unauthorized).
    expect(response.status).to.be.equal(401);
    
    // Expect the response body to contain an error message.
    expect(response.body).to.deep.equal({ message: 'Username or password invalid' });
  })

  it('Returns 200 if credentials are correct', async function () {
    // Stub the UserModel's findOne method to return a user with correct credentials.
    sinon.stub(UserModel, 'findOne').resolves(UserModel.build({
      username: 'userTeste',
      vocation: 'Guerreiro',
      level: 10,
      password: bcryptUtil.hash('123'),
    }));

    // Send a request with complete user data.
    const response = await chai.request(app).post('/login').send(userMock.bodyComplete);
    
    // Expect the response status to be 200 (OK).
    expect(response.status).to.be.equal(200);
    
    // Expect the response body to contain a token property.
    expect(response.body).to.have.property('token');
  })
});
