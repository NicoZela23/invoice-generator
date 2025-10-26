const PdfPrinter = require('pdfmake');
const fs = require('fs');

const fonts = {
  Roboto: {
    normal: 'fonts/Roboto-Regular.ttf',
    bold: 'fonts/Roboto-Bold.ttf',
    italics: 'fonts/Roboto-Italic.ttf',
    bolditalics: 'fonts/Roboto-BoldItalic.ttf'
  }
};

const printer = new PdfPrinter(fonts);

// Load the invoice data
const invoiceData = JSON.parse(fs.readFileSync('invoiceData.json'));
const invoice = invoiceData.invoice;

// Calculate amounts and total
let total = 0;
const items = invoice.items.map(item => {
  const amount = item.quantity * item.price;
  total += amount;
  return [item.description, item.quantity, `$${item.price}`, `$${amount}`];
});

const docDefinition = {
  content: [
    {
      columns: [
        { text: 'INVOICE', style: 'header' },
        { text: `NO. ${invoice.number}`, alignment: 'right' }
      ]
    },
    {
      columns: [
        { text: `Date: ${invoice.date}` },
        { text: '' }
      ]
    },
    { text: ' ', margin: [0, 10] },
    {
      columns: [
        {
          text: [
            { text: 'Billed to:\n', style: 'subheader' },
            `${invoice.billedTo.name}\n`,
            `${invoice.billedTo.address}\n`,
            `${invoice.billedTo.email}`
          ]
        },
        {
          text: [
            { text: 'From:\n', style: 'subheader' },
            `${invoice.from.name}\n`,
            `${invoice.from.address}\n`,
            `${invoice.from.email}`
          ]
        }
      ]
    },
    { text: ' ', margin: [0, 20] },
    {
      layout: 'lightHorizontalLines',
      table: {
        headerRows: 1,
        widths: ['*', 'auto', 'auto', 'auto'],
        body: [
          ['Item', 'Quantity', 'Price', 'Amount'],
          ...items,
          ['', '', { text: 'Total', bold: true }, { text: `$${total}`, bold: true }]
        ]
      }
    },
    { text: ' ', margin: [0, 20] },
    {
      text: [
        { text: 'Payment method: ', bold: true },
        `${invoice.paymentMethod}`
      ]
    },
    {
      text: [
        { text: 'Note: ', bold: true },
        `${invoice.note}`
      ]
    }
  ],
  styles: {
    header: {
      fontSize: 30,
      bold: true
    },
    subheader: {
      fontSize: 12,
      bold: true
    }
  },
  defaultStyle: {
    font: 'Roboto'
  }
};

const pdfDoc = printer.createPdfKitDocument(docDefinition);
pdfDoc.pipe(fs.createWriteStream('invoice.pdf'));
pdfDoc.end();

console.log('Invoice generated successfully!');
