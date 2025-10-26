# Invoice Generator

This project is a simple command-line tool for generating PDF invoices from a JSON data file.

## Functionality

The script `invoiceGenerator.js` reads invoice data from `invoiceData.json`, calculates the total amount for the items listed, and generates a PDF file named `invoice.pdf` in the same directory.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

## Installation

1.  Clone the repository or download the source code.
2.  Open a terminal in the project directory.
3.  Install the required dependencies:
    ```bash
    npm install
    ```

## Execution

To generate an invoice, run the following command in your terminal:

```bash
node invoiceGenerator.js
```

This will create a new `invoice.pdf` file in the project root.

## How to Change Invoice Data

All the data for the invoice is stored in the `invoiceData.json` file. To change the details of the invoice, you need to edit this file.

The JSON file has the following structure:

```json
{
  "invoice": {
    "number": "000001",
    "date": "02 June, 2030",
    "billedTo": {
      "name": "Studio Shodwe",
      "address": "123 Anywhere St., Any City",
      "email": "hello@reallygreatsite.com"
    },
    "from": {
      "name": "Olivia Wilson",
      "address": "123 Anywhere St., Any City",
      "email": "hello@reallygreatsite.com"
    },
    "items": [
      {
        "description": "Logo",
        "quantity": 1,
        "price": 500
      },
      {
        "description": "Banner (2x6m)",
        "quantity": 2,
        "price": 45
      }
    ],
    "paymentMethod": "Cash",
    "note": "Thank you for choosing us!"
  }
}
```

### Fields to Modify:

-   `number`: The invoice number.
-   `date`: The date of the invoice.
-   `billedTo`: An object containing the name, address, and email of the recipient.
-   `from`: An object containing the name, address, and email of the sender.
-   `items`: An array of objects, where each object represents a line item in the invoice.
    -   `description`: The name or description of the item.
    -   `quantity`: The quantity of the item.
    -   `price`: The price per item.
-   `paymentMethod`: The method of payment.
-   `note`: Any additional notes to include at the bottom of the invoice.

Simply change the values in this file and run the script again to generate a new PDF with the updated information.
