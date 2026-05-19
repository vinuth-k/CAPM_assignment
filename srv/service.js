
const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Orders } = this.entities;
    const northwind = await cds.connect.to('Northwind');
// Create
    this.before('CREATE', Orders, async (req) => {
        const data = req.data;
        if(data.Quantity <= 0){
            req.error(400, 'Quantity must be greater than 0');
        }
        if(data.Price <= 0) {
            req.error(400, 'Price must be greater than 0');
        }
        data.TotalAmount = data.Quantity * data.Price;
        if(!data.Status) {
            data.Status = 'NEW';
        }
    });

// Update
    this.before('UPDATE',Orders,async (req)=>{
        const data = req.data;
        if(data.Quantity && data.Quantity <= 0){
            req.error(400, 'Quantity must be greater than 0');
        }
        if(data.Price && data.Price <= 0){
            req.error(400, 'Price must be greater than 0');
        }
        if(data.Quantity && data.Price){
            data.TotalAmount = data.Quantity * data.Price;
        } 

    });
// Fetch External Data
    this.on('fetchCustomers', async ()=>{
        const res = await northwind.run(
            SELECT.from('Customers')
        );
        return res.map(c => ({
            CustomerID: c.CustomerID,
            CompanyName: c.CompanyName,
            ContactName: c.ContactName,
            City: c.City,
            Country: c.Country
        }));
    });
// Cancel Order
    this.on('cancelOrder',async (req) => {
        const {ID}=req.data;
        await UPDATE(Orders)
            .set({Status:'CANCELLED'})
            .where({ ID});
        return `Order ${ID} cancelled successfully`;
    });
});