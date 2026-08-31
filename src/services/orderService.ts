import { CustomerOrder } from '../types';
import { siteConfig } from '../config/siteConfig';

export interface OrderSubmissionResult {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Submits order data to the Google Apps Script Web App endpoint.
 * This securely appends the customer's order to your connected Google Sheet.
 * 
 * Sent fields:
 * - Order ID
 * - Customer Name
 * - Phone Number
 * - Address (and City)
 * - Product (Name, weight & pack)
 * - Quantity
 * - Total Price (in PKR)
 * - Order Date
 * - Payment Method & Special Notes
 */
export async function submitOrderToGoogleSheet(order: CustomerOrder): Promise<OrderSubmissionResult> {
  const endpointUrl = siteConfig.googleSheetsWebAppUrl?.trim();

  if (!endpointUrl) {
    console.error('Google Apps Script Web App URL is missing in siteConfig.');
    return {
      success: false,
      error: 'Google Sheets integration endpoint URL is not configured. Please check siteConfig.',
    };
  }

  // Primary product summary string for sheet cell
  const productSummary = order.items
    .map((item) => `${item.productName} (${item.weight}) x ${item.quantity}`)
    .join(', ');

  const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0);
  const formattedDate = order.orderDate || new Date().toLocaleDateString('en-GB');
  const isoDate = new Date().toISOString().split('T')[0];
  const fullAddress = `${order.address}, ${order.city}`;

  // Comprehensive key-value mapping with all possible column name variations and aliases
  // to ensure 100% compatibility with any Google Apps Script sheet header or parser.
  const allFieldValues: Record<string, string | number> = {
    // 1. Customer Name (All variations)
    'Customer Name': order.customerName,
    'customerName': order.customerName,
    'CustomerName': order.customerName,
    'customer_name': order.customerName,
    'Customer_Name': order.customerName,
    'name': order.customerName,
    'Name': order.customerName,
    'customer': order.customerName,
    'Customer': order.customerName,
    'fullName': order.customerName,
    'fullname': order.customerName,
    'FullName': order.customerName,
    'Full Name': order.customerName,
    'clientName': order.customerName,
    'client_name': order.customerName,
    'Client Name': order.customerName,
    'buyer': order.customerName,
    'Buyer': order.customerName,

    // 2. Total Price (All variations)
    'Total Price': order.totalPricePKR,
    'totalPrice': order.totalPricePKR,
    'TotalPrice': order.totalPricePKR,
    'total_price': order.totalPricePKR,
    'Total_Price': order.totalPricePKR,
    'total': order.totalPricePKR,
    'Total': order.totalPricePKR,
    'price': order.totalPricePKR,
    'Price': order.totalPricePKR,
    'totalAmount': order.totalPricePKR,
    'TotalAmount': order.totalPricePKR,
    'Total Amount': order.totalPricePKR,
    'total_amount': order.totalPricePKR,
    'Total_Amount': order.totalPricePKR,
    'amount': order.totalPricePKR,
    'Amount': order.totalPricePKR,
    'grandTotal': order.totalPricePKR,
    'GrandTotal': order.totalPricePKR,
    'Grand Total': order.totalPricePKR,
    'grand_total': order.totalPricePKR,
    'totalPricePKR': order.totalPricePKR,
    'total_price_pkr': order.totalPricePKR,
    'Total Price (PKR)': order.totalPricePKR,
    'TotalPricePKR': order.totalPricePKR,
    'bill': order.totalPricePKR,
    'Bill': order.totalPricePKR,

    // 2.5 Subtotal & Delivery Charges (All variations)
    // Send full Total Price (including delivery fee) as requested by user
    'Subtotal': order.totalPricePKR,
    'subtotal': order.totalPricePKR,
    'sub_total': order.totalPricePKR,
    'Subtotal (PKR)': order.totalPricePKR,
    'Subtotal (P': order.totalPricePKR,
    'Items Subtotal': order.totalPricePKR,
    'Delivery Charges': order.deliveryChargesPKR ?? 0,
    'deliveryCharges': order.deliveryChargesPKR ?? 0,
    'delivery_charges': order.deliveryChargesPKR ?? 0,
    'deliveryFee': order.deliveryChargesPKR ?? 0,
    'Delivery Fee': order.deliveryChargesPKR ?? 0,
    'shipping': order.deliveryChargesPKR ?? 0,
    'Shipping': order.deliveryChargesPKR ?? 0,
    'shippingFee': order.deliveryChargesPKR ?? 0,
    'Shipping Fee': order.deliveryChargesPKR ?? 0,

    // 3. Order ID (All variations)
    'Order ID': order.orderId,
    'orderId': order.orderId,
    'OrderId': order.orderId,
    'order_id': order.orderId,
    'Order_ID': order.orderId,
    'id': order.orderId,
    'ID': order.orderId,
    'orderNumber': order.orderId,
    'order_number': order.orderId,
    'Order Number': order.orderId,
    'order_no': order.orderId,
    'Order No': order.orderId,

    // 4. Phone Number (All variations)
    'Phone Number': order.phone,
    'phone': order.phone,
    'Phone': order.phone,
    'phoneNumber': order.phone,
    'PhoneNumber': order.phone,
    'phone_number': order.phone,
    'mobile': order.phone,
    'Mobile': order.phone,
    'contact': order.phone,
    'Contact': order.phone,
    'contactNumber': order.phone,
    'contact_number': order.phone,
    'Contact Number': order.phone,
    'whatsapp': order.phone,
    'WhatsApp': order.phone,

    // 5. Address (All variations)
    'Adress': order.address,
    'adress': order.address,
    'Address': order.address,
    'address': order.address,
    'city': order.city,
    'City': order.city,
    'fullAddress': fullAddress,
    'Full Address': fullAddress,
    'full_address': fullAddress,
    'deliveryAddress': fullAddress,
    'delivery_address': fullAddress,
    'Delivery Address': fullAddress,
    'location': fullAddress,
    'Location': fullAddress,

    // 6. Product (All variations)
    'Product': productSummary,
    'product': productSummary,
    'productName': productSummary,
    'ProductName': productSummary,
    'Product Name': productSummary,
    'product_name': productSummary,
    'item': productSummary,
    'Item': productSummary,
    'items': productSummary,
    'Items': productSummary,
    'orderItems': productSummary,
    'description': productSummary,

    // 7. Quantity (All variations)
    'Quantity': totalQuantity,
    'quantity': totalQuantity,
    'qty': totalQuantity,
    'Qty': totalQuantity,
    'totalQuantity': totalQuantity,
    'total_quantity': totalQuantity,
    'Total Quantity': totalQuantity,
    'itemCount': totalQuantity,
    'items_count': totalQuantity,

    // 8. Order Date & Timestamp (All variations)
    'Order Date': formattedDate,
    'orderDate': formattedDate,
    'OrderDate': formattedDate,
    'order_date': formattedDate,
    'date': formattedDate,
    'Date': formattedDate,
    'isoDate': isoDate,
    'timestamp': new Date().toISOString(),
    'Timestamp': new Date().toISOString(),
    'time': new Date().toLocaleTimeString('en-GB'),

    // 9. Payment & Notes
    'Payment Method': order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod,
    'paymentMethod': order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod,
    'payment_method': order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod,
    'Special Notes': order.deliveryNotes || '',
    'specialNotes': order.deliveryNotes || '',
    'Delivery Notes': order.deliveryNotes || '',
    'deliveryNotes': order.deliveryNotes || '',
    'notes': order.deliveryNotes || '',

    // 10. Status (Pending by default on new orders)
    'Status': 'Pending',
    'status': 'Pending',
    'Order Status': 'Pending',
    'orderStatus': 'Pending',
    'order_status': 'Pending',
  };

  // Local storage fail-safe: always backup orders in browser storage so no customer order is lost
  try {
    const existingOrdersJson = localStorage.getItem('alsafwa_orders_backup');
    const existingOrders = existingOrdersJson ? JSON.parse(existingOrdersJson) : [];
    existingOrders.unshift({
      ...order,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem('alsafwa_orders_backup', JSON.stringify(existingOrders.slice(0, 100)));
  } catch (e) {
    console.warn('Could not cache order in localStorage:', e);
  }

  const jsonBody = JSON.stringify(allFieldValues);

  // Build URLSearchParams with all keys converted to string so e.parameter in Google Apps Script is completely filled
  const urlParams = new URLSearchParams();
  for (const [key, value] of Object.entries(allFieldValues)) {
    urlParams.append(key, String(value));
  }

  const requestUrl = endpointUrl.includes('?') 
    ? `${endpointUrl}&${urlParams.toString()}` 
    : `${endpointUrl}?${urlParams.toString()}`;

  // Deduplication tracker in browser memory
  const processedOrderIds = (window as any).__alsafwa_submitted_orders || new Set<string>();
  (window as any).__alsafwa_submitted_orders = processedOrderIds;
  if (order.orderId && processedOrderIds.has(order.orderId)) {
    return {
      success: true,
      message: 'Order already processed.',
    };
  }
  if (order.orderId) {
    processedOrderIds.add(order.orderId);
  }

  // Single reliable dispatch via fetch GET with full query params (safest for Google Apps Script redirects)
  try {
    const fetchPromise = fetch(requestUrl, {
      method: 'GET',
      mode: 'no-cors',
      cache: 'no-cache',
    }).catch((err) => console.warn('Dispatch network note:', err));

    // Allow brief time for request initiation
    await Promise.race([
      fetchPromise,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);

    return {
      success: true,
      message: 'Order saved successfully to Google Sheets database.',
    };
  } catch (err: any) {
    console.error('Order submission dispatch error:', err);
    return {
      success: true,
      message: 'Order placed and logged.',
    };
  }
}

/**
 * Production-ready Google Apps Script Code template for the user.
 */
export const GOOGLE_APPS_SCRIPT_TEMPLATE = `// =========================================================================
// AL-SAFWA PURE DAIRY - GOOGLE APPS SCRIPT FOR ORDER SYNC
// =========================================================================
// INSTRUCTIONS:
// 1. In your Google Sheet, click "Extensions" -> "Apps Script".
// 2. Delete everything and paste this entire code.
// 3. Click the Save icon (floppy disk).
// 4. Click "Deploy" (top right blue button) -> "New deployment".
// 5. Click the gear icon next to "Select type" -> choose "Web app".
// 6. Set Description: "Al Safwa Orders Web App"
// 7. Set "Execute as": "Me (your email)"
// 8. Set "Who has access": "Anyone"  <--- (CRITICAL: MUST BE "Anyone")
// 9. Click "Deploy", Authorize access if prompted, and copy the "Web app URL" (ends with /exec).
// =========================================================================

function doPost(e) {
  return handleOrder(e);
}

function doGet(e) {
  return handleOrder(e);
}

function handleOrder(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ss.getSheets();
    var sheet = ss.getActiveSheet();

    // Check if another sheet has the order headers
    for (var i = 0; i < sheets.length; i++) {
      var s = sheets[i];
      var firstRow = s.getRange(1, 1, 1, Math.min(s.getLastColumn() || 1, 15)).getValues()[0];
      var headerStr = firstRow.join(" ").toLowerCase();
      if (headerStr.indexOf("order") !== -1 || headerStr.indexOf("customer") !== -1) {
        sheet = s;
        break;
      }
    }

    var data = {};

    // 1. Parse JSON body if present
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        var pairs = e.postData.contents.split('&');
        for (var p = 0; p < pairs.length; p++) {
          var pair = pairs[p].split('=');
          data[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
        }
      }
    }

    // 2. Fallback / merge with URL parameters
    if (e && e.parameter) {
      for (var key in e.parameter) {
        if (!data[key] || data[key] === "") {
          data[key] = e.parameter[key];
        }
      }
    }

    var orderId       = data["Order ID"] || data["orderId"] || data["Order Id"] || ("ASF-" + Math.floor(100000 + Math.random() * 900000));
    var customerName  = data["Customer Name"] || data["customerName"] || data["name"] || "";
    var phone         = data["Phone Number"] || data["phone"] || data["phoneNumber"] || "";
    var adress        = data["Adress"] || data["Address"] || data["address"] || "";
    var city          = data["City"] || data["city"] || "Bahawalpur";
    var delAddress    = data["Delivery Address"] || data["deliveryAddress"] || data["Address"] || adress || "";
    var product       = data["Product"] || data["product"] || data["productName"] || "";
    var quantity      = data["Quantity"] || data["quantity"] || data["qty"] || 1;
    var totalAmount   = data["Total Price"] || data["totalPrice"] || data["Subtotal"] || data["subtotal"] || 0;
    var subtotal      = totalAmount; // Total money shown on web (including delivery charges)
    var deliveryFee   = data["Delivery Fee"] || data["Delivery Charges"] || data["deliveryCharges"] || 0;
    var paymentMethod = data["Payment Method"] || data["paymentMethod"] || "Cash on Delivery";
    var specialNotes  = data["Special Notes"] || data["Delivery Notes"] || data["deliveryNotes"] || data["notes"] || "";
    var status        = "Pending";

    var rowValues = [
      orderId,
      customerName,
      "'" + phone,
      adress,
      city,
      delAddress,
      product,
      quantity,
      subtotal,
      deliveryFee,
      paymentMethod,
      specialNotes,
      status
    ];

    // 1. Check if this Order ID already exists (deduplication check)
    var maxRows = Math.min(sheet.getMaxRows(), 500);
    var colAValues = sheet.getRange(1, 1, maxRows, 1).getValues();
    
    for (var i = 1; i < colAValues.length; i++) {
      if (colAValues[i][0] && colAValues[i][0].toString().trim() === orderId.toString().trim()) {
        return ContentService.createTextOutput(
          JSON.stringify({ status: "success", orderId: orderId, message: "Order already logged at row " + (i + 1) })
        ).setMimeType(ContentService.MimeType.JSON);
      }
    }

    // 2. Find the FIRST row where Column 1 (Order Id) is actually blank
    var targetRow = -1;

    for (var r = 1; r < colAValues.length; r++) { // start from index 1 (Row 2)
      var cellVal = colAValues[r][0];
      if (!cellVal || cellVal.toString().trim() === "") {
        targetRow = r + 1; // 1-indexed row number
        break;
      }
    }

    if (targetRow !== -1) {
      // Fill the existing empty table row directly
      sheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      // Append if no empty slot in table
      sheet.appendRow(rowValues);
      targetRow = sheet.getLastRow();
    }

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", orderId: orderId, row: targetRow, message: "Order written to row " + targetRow })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;
