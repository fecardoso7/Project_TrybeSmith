import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import OrderModel from '../../../src/database/models/order.model';
import orderMock from '../../mocks/order.mock';
import app from '../../../src/app';
import ProductModel from '../../../src/database/models/product.model';

chai.use(chaiHttp);

// Describe block for testing the 'GET /orders' endpoint
describe('GET /orders', function () { 
  // Restore any spies or stubs before each test case
  beforeEach(function () {
    sinon.restore();
  });

  // Test case for a successful request
  it('should return status 200 and order data when the request is successful', async function () {
    // Stub the 'findAll' method of the 'OrderModel' to resolve with mock data
    sinon.stub(OrderModel, 'findAll').resolves(
      orderMock.validOrderListFromDB
        .map((order) => OrderModel.build(order, {
          include: [ { model: ProductModel, as: 'productIds', attributes: ['id'] } ]
        }))
    );

    // Send a GET request to the '/orders' endpoint using chai-http
    const httpResponse = await chai.request(app).get('/orders');

    // Assert that the response status code is 200 (OK)
    expect(httpResponse.status).to.be.equal(200);

    // Assert that the response body matches the expected valid order list response
    expect(httpResponse.body).to.be.deep.equal(orderMock.validOrderListResponse);
  });
});
