import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import ProductModel from '../../../src/database/models/product.model';
import productMock from '../../mocks/product.mock';
import app from '../../../src/app';

chai.use(chaiHttp);

describe('POST /products', function () {
  beforeEach(function () {
    sinon.restore();
  });

  describe('When the request is made with valid data', function () {
    beforeEach(function () {
      sinon.stub(ProductModel, 'create').resolves(ProductModel.build(productMock.validTransactionFromDB));
    });

    it('should return status 201', async function () {
      const httpResponse = await chai.request(app).post('/products').send(productMock.validTransactionBody);
      expect(httpResponse.status).to.be.equal(201);
    });

    it('should return the created product data', async function () {
      const httpResponse = await chai.request(app).post('/products').send(productMock.validTransactionBody);
      expect(httpResponse.body).to.be.deep.equal(productMock.validTransactionFromDB);
    });
  });

  describe('When the request is made with invalid data', function () {
    it('should return status 400', async function () {
      const httpResponse = await chai.request(app).post('/products').send(productMock.emptyNameTransaction);
      expect(httpResponse.status).to.be.equal(400);
    });

    it('should return an error message', async function () {
      const httpResponse = await chai.request(app).post('/products').send(productMock.emptyNameTransaction);
      expect(httpResponse.body).to.be.deep.equal({ message: 'Product data is invalid' });
    });
  });
});
