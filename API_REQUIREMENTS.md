Recommended API count: `6`

1. `GET /orders/:orderId/summary`
   Returns order number, material, quantity, plant, sales org, delivery date, and current status.
2. `GET /orders/:orderId/details`
   Returns order detail section fields like sales district, division, incoterm, payment term, and document type.
3. `GET /orders/:orderId/items`
   Returns the order breakdown grid rows.
4. `GET /orders/:orderId/customer`
   Returns sold-to, ship-to, billing address, shipping address, remarks, and delivery dates.
5. `GET /orders/:orderId/timeline`
   Returns the left-side progress history.
6. `GET /orders/:orderId/meta`
   Returns available statuses, action dropdown items, document counters, and tab metadata.