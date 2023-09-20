import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import ProductModel from '../../../src/database/models/product.model';
import productMock from '../../mocks/product.mock';
import app from '../../../src/app';

chai.use(chaiHttp);

describe('POST /products', function () { 
  beforeEach(function () { 
    // Restore any stubbed methods before each test.
    sinon.restore(); 
  });

  it('should return status 201 and the created product data when a valid request is made', async function () {
    // Stub the create method of ProductModel to resolve with valid product data.
    sinon.stub(ProductModel, 'create').resolves(ProductModel.build(productMock.validProductFromDB));

    // Send a POST request to create a product with valid data.
    const httpResponse = await chai.request(app).post('/products').send(productMock.validProductBody);

    // Assert that the response status is 201 (Created) and the response body matches the expected product data.
    expect(httpResponse.status).to.be.equal(201);
    expect(httpResponse.body).to.be.deep.equal(productMock.validProductFromDB);
  });

  it('should return status 422 and an error message when the "name" field is empty in the request', async function () {
    // Send a POST request to create a product with an empty "name" field.
    const httpResponse = await chai.request(app).post('/products').send(productMock.emptyNameProduct);

    // Assert that the response status is 422 (Unprocessable Entity) and the response body contains the expected error message.
    expect(httpResponse.status).to.be.equal(422);
    expect(httpResponse.body).to.be.deep.equal({ message: '"name" is not allowed to be empty' });
  });

  it('should return status 400 and an error message when the "name" field is missing in the request', async function () {
    // Send a POST request to create a product without the "name" field.
    const httpResponse = await chai.request(app).post('/products').send(productMock.withoutNameProduct);

    // Assert that the response status is 400 (Bad Request) and the response body contains the expected error message.
    expect(httpResponse.status).to.be.equal(400);
    expect(httpResponse.body).to.be.deep.equal({ message: '"name" is required' });
  });
});
