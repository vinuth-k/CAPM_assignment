namespace order.management;

using { cuid } from '@sap/cds/common';

entity Orders :cuid{
    CustomerID: String(50);
    OrderDate: Date;
    ProductName: String(100);
    Quantity: Integer;
    Price: Decimal(10, 2);
    TotalAmount: Decimal(10, 2);
    Status: String(20);   
}

