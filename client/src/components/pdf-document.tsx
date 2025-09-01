import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { Invoice } from "@shared/schema";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    paddingTop: 35,
    paddingBottom: 35,
    paddingHorizontal: 35,
    lineHeight: 1.5,
    color: "#333",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  companyInfo: {
    marginTop: 10,
  },
  companyName: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  address: {
    fontSize: 10,
    color: "#666",
    lineHeight: 1.4,
  },
  invoiceDetails: {
    alignItems: "flex-end",
  },
  invoiceNumber: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  dateInfo: {
    fontSize: 10,
    color: "#666",
  },
  billToSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  clientInfo: {
    fontSize: 10,
    color: "#666",
    lineHeight: 1.4,
  },
  clientName: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#333",
  },
  table: {
    marginBottom: 30,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#ccc",
    borderBottomStyle: "solid",
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableHeaderCell: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    borderBottomStyle: "solid",
    paddingVertical: 8,
  },
  tableCell: {
    fontSize: 10,
    color: "#333",
  },
  descriptionCell: {
    flex: 3,
  },
  quantityCell: {
    flex: 1,
    textAlign: "center",
  },
  rateCell: {
    flex: 1,
    textAlign: "right",
  },
  amountCell: {
    flex: 1,
    textAlign: "right",
    fontWeight: "bold",
  },
  totalsSection: {
    alignItems: "flex-end",
    marginBottom: 30,
  },
  totalsContainer: {
    width: 200,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  totalLabel: {
    fontSize: 10,
    color: "#666",
  },
  totalValue: {
    fontSize: 10,
    color: "#333",
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderTopWidth: 2,
    borderTopColor: "#ccc",
    borderTopStyle: "solid",
    marginTop: 8,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  notesSection: {
    marginTop: 20,
  },
  notesTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  notesText: {
    fontSize: 10,
    color: "#666",
    lineHeight: 1.4,
  },
});

interface PDFDocumentProps {
  invoice: Invoice;
}

export function PDFDocument({ invoice }: PDFDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>INVOICE</Text>
            <View style={styles.companyInfo}>
              <Text style={styles.companyName}>{invoice.fromName}</Text>
              <Text style={styles.address}>{invoice.fromEmail}</Text>
              {invoice.fromAddress && (
                <Text style={styles.address}>{invoice.fromAddress}</Text>
              )}
            </View>
          </View>
          
          <View style={styles.invoiceDetails}>
            <Text style={styles.invoiceNumber}>{invoice.number}</Text>
            <Text style={styles.dateInfo}>Issue Date: {invoice.issueDate}</Text>
            <Text style={styles.dateInfo}>Due Date: {invoice.dueDate}</Text>
          </View>
        </View>

        {/* Bill To */}
        <View style={styles.billToSection}>
          <Text style={styles.sectionTitle}>Bill To:</Text>
          <Text style={styles.clientName}>{invoice.clientName}</Text>
          {invoice.clientEmail && (
            <Text style={styles.clientInfo}>{invoice.clientEmail}</Text>
          )}
          {invoice.clientAddress && (
            <Text style={styles.clientInfo}>{invoice.clientAddress}</Text>
          )}
        </View>

        {/* Line Items Table */}
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, styles.descriptionCell]}>Description</Text>
            <Text style={[styles.tableHeaderCell, styles.quantityCell]}>Qty</Text>
            <Text style={[styles.tableHeaderCell, styles.rateCell]}>Rate</Text>
            <Text style={[styles.tableHeaderCell, styles.amountCell]}>Amount</Text>
          </View>
          
          {/* Table Rows */}
          {invoice.lineItems.map((item, index) => (
            <View key={item.id} style={styles.tableRow}>
              <Text style={[styles.tableCell, styles.descriptionCell]}>
                {item.description}
              </Text>
              <Text style={[styles.tableCell, styles.quantityCell]}>
                {item.quantity}
              </Text>
              <Text style={[styles.tableCell, styles.rateCell]}>
                ${item.rate.toFixed(2)}
              </Text>
              <Text style={[styles.tableCell, styles.amountCell]}>
                ${item.amount.toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalsContainer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal:</Text>
              <Text style={styles.totalValue}>${invoice.subtotal.toFixed(2)}</Text>
            </View>
            
            {invoice.taxRate > 0 && (
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Tax ({invoice.taxRate}%):</Text>
                <Text style={styles.totalValue}>${invoice.taxAmount.toFixed(2)}</Text>
              </View>
            )}
            
            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>Total:</Text>
              <Text style={styles.grandTotalValue}>${invoice.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {invoice.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Notes:</Text>
            <Text style={styles.notesText}>{invoice.notes}</Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
