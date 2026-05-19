using {order.management as om} from '../db/schema';

service OrderService {

    entity Orders as projection on om.Orders;

    action   cancelOrder(ID: UUID) returns String;

    function fetchCustomers() returns array of Customers;

    entity Customers {
      key  CustomerID  : String;
        CompanyName : String;
        ContactName : String;
        City        : String;
        Country     : String;
    };
}
