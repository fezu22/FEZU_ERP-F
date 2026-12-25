import { useEffect } from 'react'
import { moreUrduMessages } from './urduMore.js'

export const urduMessages = {
  'Fazal Clothes · Account statement': 'فضل کلاتھز · کھاتہ اسٹیٹمنٹ',
  'Account statement': 'کھاتہ اسٹیٹمنٹ',
  'Date': 'تاریخ',
  'Description': 'تفصیل',
  'Debit': 'ڈیبٹ',
  'Credit': 'کریڈٹ',
  'No account entries recorded.': 'کھاتے میں کوئی اندراج موجود نہیں۔',
  'Close': 'بند کریں',
  'Print statement': 'اسٹیٹمنٹ پرنٹ کریں',
  'Activity history': 'سرگرمی کی تاریخ',
  'Time': 'وقت',
  'Action': 'عمل',
  'Reference': 'حوالہ',
  'Type item name, article or colour...': 'آئٹم کا نام، آرٹیکل یا رنگ لکھیں...',
  'Quantity': 'تعداد',
  'Price per suit': 'فی سوٹ قیمت',
  'Bill': 'بل',
  'Customer': 'گاہک',
  'Total': 'کل رقم',
  'Paid': 'ادا شدہ',
  'Due at sale': 'فروخت کا بقایا',
  'Actions': 'کارروائیاں',
  'View & print sales receipt': 'رسید دیکھیں اور پرنٹ کریں',
  'Bill receipt': 'بل کی رسید',
  'Create new bill': 'نیا بل بنائیں',
  'Create bill & receipt': 'بل اور رسید بنائیں',
  'Create and preview a wholesale sales receipt.': 'تھوک فروخت کی رسید بنائیں اور دیکھیں۔',
  'Close modal': 'ونڈو بند کریں',
  'Customer & invoice info': 'گاہک اور انوائس کی معلومات',
  'Walk-in customer': 'عام گاہک',
  'Other / Custom customer': 'دوسرا / حسبِ ضرورت گاہک',
  'e.g. Customer name': 'مثلاً گاہک کا نام',
  'e.g. 0300 1234567': 'مثلاً 0300 1234567',
  'e.g. PAD-8812': 'مثلاً PAD-8812',
  'e.g. Lahore, Faisalabad...': 'مثلاً لاہور، فیصل آباد...',
  'Bill line items': 'بل کی اشیاء',
  'Item article': 'آئٹم / آرٹیکل',
  'Shade / Colour': 'شیڈ / رنگ',
  'Qty': 'تعداد',
  'Rate (Rs.)': 'قیمت (روپے)',
  'Item name': 'آئٹم کا نام',
  'e.g. Sky blue': 'مثلاً آسمانی نیلا',
  'Remove item': 'آئٹم ہٹائیں',
  'Payment & totals': 'ادائیگی اور مجموعہ',
  'Subtotal': 'ذیلی مجموعہ',
  'Discount': 'رعایت',
  'Total bill': 'کل بل',
  'Total paid': 'کل ادا شدہ',
  'Added return items': 'واپسی کی شامل کردہ اشیاء',
  'Scan / type code': 'کوڈ اسکین کریں یا لکھیں',
  'Sellable stock': 'قابلِ فروخت اسٹاک',
  'Damaged': 'خراب',
  'Defective': 'نقص زدہ',
  'Full name / business *': 'پورا نام / کاروبار *',
  'e.g. Ali Traders': 'مثلاً علی ٹریڈرز',
  'Phone': 'فون',
  'City': 'شہر',
  'Lahore / Faisalabad': 'لاہور / فیصل آباد',
  'Address': 'پتہ',
  'Shop #, Market, Area': 'دکان نمبر، مارکیٹ، علاقہ',
  'Opening balance (negative for advance)': 'ابتدائی بیلنس (ایڈوانس کے لیے منفی)',
  'Added stock': 'شامل کردہ اسٹاک',
  'Item details': 'آئٹم کی تفصیل',
  'Batch number': 'بیچ نمبر',
  'e.g. BATCH-01': 'مثلاً BATCH-01',
  'Product name': 'پروڈکٹ کا نام',
  'e.g. Lawn Suit': 'مثلاً لان سوٹ',
  'Article / design number': 'آرٹیکل / ڈیزائن نمبر',
  'Article:': 'آرٹیکل:',
  'Brand Name:': 'برانڈ کا نام:',
  'Leave blank if unavailable': 'موجود نہ ہو تو خالی چھوڑیں',
  'Rack / location': 'ریک / مقام',
  'Rack A1': 'ریک A1',
  'Size': 'سائز',
  'M / L': 'M / L',
  'No product codes yet. Receive a delivery to add products.': 'ابھی کوئی پروڈکٹ کوڈ نہیں۔ پروڈکٹس شامل کرنے کے لیے ڈیلیوری وصول کریں۔',
  'Reference': 'حوالہ',
  'Supplier': 'سپلائر',
  'Delivery': 'ڈیلیوری',
  'Pending cheques': 'زیرِ التوا چیک',
  'Bank movement': 'بینک کی نقل و حرکت',
  'Choose retailer': 'دکاندار منتخب کریں',
  'Type the returned item name': 'واپس کردہ آئٹم کا نام لکھیں',
  'Choose the retailer to see only their purchases.': 'صرف اسی دکاندار کی خریداری دیکھنے کے لیے اسے منتخب کریں۔',
  'No sales recorded.': 'کوئی فروخت درج نہیں۔',
  'Saved daily records': 'محفوظ روزانہ ریکارڈ',
  'Expected': 'متوقع',
  'Actual': 'حقیقی',
  'Difference': 'فرق',
  'Note': 'نوٹ',
  'Added return item': 'واپسی کا آئٹم شامل کیا گیا',
  'Product': 'پروڈکٹ',
  'Supplier / batch': 'سپلائر / بیچ',
  'Location': 'مقام',
  'Available': 'دستیاب',
  'Reserved': 'مختص',
  'Cost / sale': 'لاگت / فروخت',
  'Supplier': 'سپلائر',
  'Batch': 'بیچ',
  'Arrival date': 'وصولی کی تاریخ',
  'Originally received': 'اصل میں وصول شدہ',
  'Edit product': 'پروڈکٹ میں ترمیم',
  'Adjustment': 'ایڈجسٹمنٹ',
  'Add stock': 'اسٹاک بڑھائیں',
  'Remove stock': 'اسٹاک کم کریں',
  'Labels (comma separated)': 'لیبل (کوما سے الگ کریں)',
  'Status': 'حالت',
  'Active': 'فعال',
  'Inactive': 'غیر فعال',
  'Adjustment': 'ایڈجسٹمنٹ',
  'Search product, batch or supplier...': 'پروڈکٹ، بیچ یا سپلائر تلاش کریں...',
  'Users & permissions': 'صارفین اور اجازتیں',
  'Full name': 'پورا نام',
  'Email': 'ای میل',
  'Temporary password (12+ characters)': 'عارضی پاس ورڈ (کم از کم 12 حروف)',
  'Staff': 'عملہ',
  'Administrator': 'منتظم',
  'Administrators receive access to all areas.': 'منتظم کو تمام حصوں تک رسائی حاصل ہوتی ہے۔',
  'Creating user…': 'صارف بنایا جا رہا ہے…',
  'Create user': 'صارف بنائیں',
  'User created.': 'صارف بنا دیا گیا۔',
  'User updated.': 'صارف کی معلومات اپ ڈیٹ ہو گئیں۔',
  'User deleted.': 'صارف حذف کر دیا گیا۔',
  'Loading users…': 'صارفین لوڈ ہو رہے ہیں…',
  'Permissions': 'اجازتیں',
  'Save permissions': 'اجازتیں محفوظ کریں',
  'Deactivate': 'غیر فعال کریں',
  'Activate': 'فعال کریں',
  'Make staff': 'عملہ بنائیں',
  'Make admin': 'منتظم بنائیں',
  'Deleting…': 'حذف ہو رہا ہے…',
  'Delete': 'حذف کریں',
  'Show password': 'پاس ورڈ دکھائیں',
  'Hide password': 'پاس ورڈ چھپائیں',
  'Show new user password': 'نئے صارف کا پاس ورڈ دکھائیں',
  'Hide new user password': 'نئے صارف کا پاس ورڈ چھپائیں',
  'English': 'انگریزی',
  'اردو': 'اردو',
  'Language': 'زبان',
  'Save language': 'زبان محفوظ کریں',
  'Language saved.': 'زبان محفوظ ہو گئی۔',
  'Select application language': 'ایپ کی زبان منتخب کریں',
  'Bills & receipts': 'بل اور رسیدیں',
  'Customer returns': 'گاہک کی واپسی',
  'Orders & held bills': 'آرڈرز اور روکے گئے بل',
  'Supplier returns': 'سپلائر کو واپسی',
  'Defects & claims': 'نقائص اور کلیمز',
  'Stock & products': 'اسٹاک اور پروڈکٹس',
  'Receive stock': 'اسٹاک وصول کریں',
  'Suppliers': 'سپلائرز',
  'Customer khata': 'گاہک کا کھاتہ',
  'Cheque register': 'چیک رجسٹر',
  'Shop expenses': 'دکان کے اخراجات',
  'Daily cash': 'روزانہ نقدی',
  'Reports': 'رپورٹس',
  'Settings': 'ترتیبات',
  'New sale': 'نئی فروخت',
  'YOUR WHOLESALE WORKSPACE': 'آپ کا تھوک کاروباری نظام',
  'WHOLESALE': 'آسان تھوک کاروبار',
  'Sign out': 'لاگ آؤٹ',
  'Sign in': 'لاگ اِن',
  'Create administrator': 'منتظم بنائیں',
  'Set up first administrator': 'پہلا منتظم بنائیں',
  'Back to sign in': 'لاگ اِن پر واپس جائیں',
  'Please wait…': 'براہِ کرم انتظار کریں…',
  'Connecting to Fazal Clothes…': 'فضل کلاتھز سے رابطہ ہو رہا ہے…',
  'Shop & receipts': 'دکان اور رسیدیں',
  'Shop name': 'دکان کا نام',
  'Low-stock alert threshold': 'کم اسٹاک کی اطلاع کی حد',
  'Receipt footer': 'رسید کا آخری پیغام',
  'Settings saved': 'ترتیبات محفوظ ہو گئیں',
  'Save settings': 'ترتیبات محفوظ کریں',
  'Make the workspace feel like your shop.': 'ایپ کو اپنی دکان کے مطابق بنائیں۔',
  'Export backup': 'بیک اپ برآمد کریں',
  'Import backup': 'بیک اپ درآمد کریں',
  'Data backup & restore': 'ڈیٹا بیک اپ اور بحالی',
  'New sale': 'نئی فروخت',
  'New customer': 'نیا گاہک',
  'Bills & receipts': 'بل اور رسیدیں',
  'Business reports': 'کاروباری رپورٹس',
  'A clear picture of how the shop is doing.': 'دکان کی کارکردگی کا واضح خلاصہ۔',
  'Export sales CSV': 'فروخت کی CSV برآمد کریں',
  'Period': 'مدت',
  'Today': 'آج',
  'Last 7 days': 'گزشتہ 7 دن',
  'This month': 'اس ماہ',
  'Custom': 'حسبِ ضرورت',
  'From': 'از',
  'To': 'تک',
  'All dates': 'تمام تاریخیں',
  'Net sales': 'خالص فروخت',
  'Estimated gross profit': 'تخمینی مجموعی منافع',
  'Customer receivables': 'گاہکوں سے وصولی',
  'Supplier payables': 'سپلائرز کو ادائیگی',
  'Gross billed': 'کل بل شدہ',
  'Returns on later return entries': 'بعد کی واپسیوں کی رقم',
  'Returns applied on bills': 'بل میں منہا کی گئی واپسی',
  'Estimated cost of goods': 'سامان کی تخمینی لاگت',
  'Shop expenses': 'دکان کے اخراجات',
  'Estimated net result': 'تخمینی خالص نتیجہ',
  'Sales by supplier': 'سپلائر کے لحاظ سے فروخت',
  'Income & spending': 'آمدنی اور خرچ',
  'Stock movements': 'اسٹاک کی نقل و حرکت',
  'Stock audit': 'اسٹاک آڈٹ',
  'Account balance audit': 'کھاتوں کے بیلنس کا آڈٹ',
  'Stored balance': 'محفوظ بیلنس',
  'Ledger balance': 'لیجر بیلنس',
  'Difference': 'فرق',
  'Daily open & closing': 'روزانہ آغاز اور اختتام',
  'Business date': 'کاروباری تاریخ',
  'Daily opening': 'دن کا آغاز',
  'Today’s movement': 'آج کی نقل و حرکت',
  'Cash sales': 'نقد فروخت',
  'Customer cash received': 'گاہک سے وصول نقد',
  'Supplier cash paid': 'سپلائر کو ادا نقد',
  'Cash refunds': 'نقد واپسی',
  'Cash expenses / withdrawals': 'نقد اخراجات / نکاسی',
  'Expected drawer cash': 'درآمد میں متوقع نقد',
  'Expected cash:': 'متوقع نقد:',
  'Difference after count:': 'گنتی کے بعد فرق:',
  'Enter counted amount': 'گنی ہوئی رقم درج کریں',
  'Cash counted in drawer': 'درج میں گنی گئی نقد رقم',
  'Cash removed / deposited (optional)': 'نکالی / جمع کرائی گئی نقد رقم (اختیاری)',
  'Save daily opening': 'دن کا آغاز محفوظ کریں',
  'Save daily closing': 'دن کا اختتام محفوظ کریں',
  'Saved daily records': 'محفوظ روزانہ ریکارڈ',
  'Bank movement': 'بینک کی نقل و حرکت',
  'Money in': 'بینک میں آمد',
  'Capital': 'سرمایہ',
  'Supplier payments': 'سپلائر کو ادائیگی',
  'Transfers': 'منتقلی',
  'Net bank movement': 'بینک کی خالص نقل و حرکت',
  'Receive a new delivery': 'نئی ڈیلیوری وصول کریں',
  'New delivery': 'نئی ڈیلیوری',
  'Arrival date': 'وصولی کی تاریخ',
  'Payment to supplier': 'سپلائر کو ادائیگی',
  'Cash (optional)': 'نقد (اختیاری)',
  'Bank transfer (optional)': 'بینک ٹرانسفر (اختیاری)',
  'Cheque amount (optional)': 'چیک کی رقم (اختیاری)',
  'Cheque details': 'چیک کی تفصیل',
  'Cheque number': 'چیک نمبر',
  'Bank name': 'بینک کا نام',
  'Cheque date': 'چیک کی تاریخ',
  'Save delivery & add stock': 'ڈیلیوری محفوظ کریں اور اسٹاک شامل کریں',
  'Suppliers': 'سپلائرز',
  'Total suppliers': 'کل سپلائرز',
  'Amount to pay': 'قابلِ ادائیگی رقم',
  'Advance balances': 'ایڈوانس بیلنس',
  'Transactions': 'لین دین',
  'Search by name...': 'نام سے تلاش کریں...',
  'Record cash payment': 'نقد ادائیگی درج کریں',
  'Account ledger': 'کھاتے کا لیجر',
  'No transactions recorded.': 'کوئی لین دین درج نہیں۔',
  'No stock batches linked.': 'کوئی اسٹاک بیچ منسلک نہیں۔',
  'View / print statement': 'اسٹیٹمنٹ دیکھیں / پرنٹ کریں',
  'Customer khata': 'گاہک کا کھاتہ',
  'Total customers': 'کل گاہک',
  'Amount to receive': 'وصولی کی رقم',
  'Advance balances': 'ایڈوانس بیلنس',
  'Record cash received': 'وصول شدہ نقد درج کریں',
  'Bulk recovery': 'متعدد وصولیاں',
  'New installment plan': 'نیا قسط پلان',
  'Record multiple recoveries': 'متعدد وصولیاں درج کریں',
  'Save recoveries': 'وصولیاں محفوظ کریں',
  'Cash': 'نقد',
  'Bank': 'بینک',
  'Installment plans': 'قسطوں کے منصوبے',
  'Next due': 'اگلی ادائیگی',
  'Receive payment': 'ادائیگی وصول کریں',
  'Total amount': 'کل رقم',
  'Number of installments': 'اقساط کی تعداد',
  'First due date': 'پہلی ادائیگی کی تاریخ',
  'Cheque register': 'چیک رجسٹر',
  'Track pending, cleared and returned cheques against their accounts.': 'کھاتوں کے زیرِ التوا، کلیئر اور واپس شدہ چیک دیکھیں۔',
  'Add manual cheque': 'چیک دستی طور پر شامل کریں',
  'Incoming from customer': 'گاہک سے وصول شدہ',
  'Outgoing to supplier': 'سپلائر کو جاری کردہ',
  'Choose account': 'کھاتہ منتخب کریں',
  'Issued / expected': 'جاری / متوقع کلیئرنس',
  'Expected clearance': 'متوقع کلیئرنس',
  'Save cheque': 'چیک محفوظ کریں',
  'Mark cleared': 'کلیئر درج کریں',
  'Mark returned': 'واپس شدہ درج کریں',
  'Mark bounced': 'باؤنس درج کریں',
  'Cancel': 'منسوخ کریں',
  'Pending': 'زیرِ التوا',
  'Cleared': 'کلیئر',
  'Returned': 'واپس شدہ',
  'Bounced': 'باؤنس شدہ',
  'Cancelled': 'منسوخ',
  'Nothing here yet.': 'ابھی یہاں کچھ نہیں۔',
  'Shop expenses': 'دکان کے اخراجات',
  'Add expense': 'اخراجات شامل کریں',
  'Expenses & finance': 'اخراجات اور مالیات',
  'Personal withdrawals': 'ذاتی نکاسی',
  'Cash expenses': 'نقد اخراجات',
  'Entries': 'اندراجات',
  'Category': 'زمرہ',
  'Paid to': 'جسے ادا کیا',
  'Method': 'طریقہ',
  'Entry type': 'اندراج کی قسم',
  'Shop expense': 'دکان کا خرچ',
  'Personal drawing': 'ذاتی نکاسی',
  'Family drawing': 'خاندانی نکاسی',
  'Account transfer': 'کھاتے کی منتقلی',
  'Utilities': 'یوٹیلٹیز',
  'Personal withdrawal': 'ذاتی نکاسی',
  'Payment method': 'ادائیگی کا طریقہ',
  'Amount': 'رقم',
  'From account (transfers)': 'کس کھاتے سے (منتقلی)',
  'To account (transfers)': 'کس کھاتے میں (منتقلی)',
  'Description': 'تفصیل',
  'Record a new defect claim': 'نئے نقص کا کلیم درج کریں',
  'Product': 'پروڈکٹ',
  'Choose product': 'پروڈکٹ منتخب کریں',
  'Choose supplier': 'سپلائر منتخب کریں',
  'Quantity': 'تعداد',
  'Reason / defect detail': 'وجہ / نقص کی تفصیل',
  'e.g. Torn fabric, print defect': 'مثلاً پھٹا کپڑا، پرنٹ کا نقص',
  'Record claim': 'کلیم درج کریں',
  'Date': 'تاریخ',
  'Supplier': 'سپلائر',
  'Qty': 'تعداد',
  'Dispatch / physical / financial': 'روانگی / جسمانی / مالی حالت',
  'Update': 'اپ ڈیٹ',
  'Approve': 'منظور کریں',
  'Reject': 'مسترد کریں',
  'Replacement': 'متبادل',
  'Details': 'تفصیل',
  'Dispatch details': 'روانگی کی تفصیل',
  'Claim dispatch and credit': 'کلیم کی روانگی اور کریڈٹ',
  'Dispatch date': 'روانگی کی تاریخ',
  'Dispatch reference': 'روانگی کا حوالہ',
  'Expected credit date': 'متوقع کریڈٹ تاریخ',
  'Physical status': 'جسمانی حالت',
  'Financial status': 'مالی حالت',
  'Quarantine': 'قرنطینہ',
  'Dispatched': 'روانہ کر دیا گیا',
  'Replacement received': 'متبادل وصول ہو گیا',
  'Credit expected': 'کریڈٹ متوقع',
  'Credited': 'کریڈٹ ہو گیا',
  'Record a return to supplier': 'سپلائر کو واپسی درج کریں',
  'Original purchase': 'اصل خریداری',
  'Choose purchase': 'خریداری منتخب کریں',
  'Choose item': 'آئٹم منتخب کریں',
  'e.g. Colour mismatch, damaged batch': 'مثلاً رنگ میں فرق، خراب بیچ',
  'Purchase': 'خریداری',
  'Item': 'آئٹم',
  'Previous returns': 'پچھلی واپسی',
  'Choose item to return': 'واپس کرنے کے لیے آئٹم منتخب کریں',
  'Sellable stock (Restock)': 'قابلِ فروخت اسٹاک (واپس شامل کریں)',
  'Damaged / Defective (Quarantine)': 'خراب / نقص زدہ (قرنطینہ)',
  'Credit to customer khata (Jama karein)': 'گاہک کے کھاتے میں کریڈٹ',
  'Cash refund from cash drawer': 'کیش دراز سے نقد واپسی',
  'Confirm & process return': 'تصدیق کریں اور واپسی درج کریں',
  'Cancel return': 'واپسی منسوخ کریں',
  'Search bill number or customer...': 'بل نمبر یا گاہک تلاش کریں...',
  'BILL': 'بل',
  'CUSTOMER': 'گاہک',
  'PURCHASE DATE': 'خریداری کی تاریخ',
  'TOTAL': 'کل رقم',
  'RETURN': 'واپسی',
  'ORIGINAL BILL': 'اصل بل',
  'DATE': 'تاریخ',
  'CREDIT': 'کریڈٹ',
  'REFUND': 'نقد واپسی',
  'Daily cash': 'روزانہ نقدی',
  'Reports': 'رپورٹس',
  'Settings': 'ترتیبات',
  'Session-only frontend workspace.': 'صرف اسی سیشن کے لیے ایپ ورک اسپیس۔',
  'Owner workspace': 'مالک کا ورک اسپیس',
  'Available': 'دستیاب',
  'Reserved': 'مختص',
  'Defective': 'نقص زدہ',
  'No': 'نہیں',
  'Yes': 'ہاں',
  'Save': 'محفوظ کریں',
  'Submit': 'جمع کریں',
  'Print': 'پرنٹ کریں',
  'Print receipt': 'رسید پرنٹ کریں',
  'Save & preview bill →': 'بل محفوظ کریں اور دیکھیں →',
  'Hold bill': 'بل روکیں',
  'Save quote': 'کوٹیشن محفوظ کریں',
  'Resume': 'جاری رکھیں',
  'Complete': 'مکمل کریں',
  'Partial delivery': 'جزوی ڈیلیوری',
  'Resume draft': 'ڈرافٹ دوبارہ کھولیں',
  'Remove': 'ہٹائیں',
  'Clear': 'صاف کریں',
  'Customer returns': 'گاہک کی واپسی',
  'Nothing here yet. Held orders and drafts will appear here.': 'ابھی یہاں کچھ نہیں۔ روکے گئے آرڈرز اور ڈرافٹس یہاں نظر آئیں گے۔',
  'Fazal Clothes': 'فضل کلاتھز',
  'Draft': 'ڈرافٹ',
  'Search': 'تلاش',
  'Enter': 'انٹر',
  'price': 'قیمت',
  'Draft · 2026-09-28': 'ڈرافٹ · 2026-09-28',
  'Customer & invoice': 'گاہک اور انوائس',
  'Customer / retailer': 'گاہک / دکاندار',
  'Existing khata:': 'موجودہ کھاتہ:',
  'Pad invoice number (optional)': 'پیڈ انوائس نمبر (اختیاری)',
  'Mobile number': 'موبائل نمبر',
  'Market / shop location': 'مارکیٹ / دکان کا پتہ',
  '+ New customer': '+ نیا گاہک',
  'Add an item': 'آئٹم شامل کریں',
  'Item name, article or colour': 'آئٹم کا نام، آرٹیکل یا رنگ',
  'Type item name, article or colour...': 'آئٹم کا نام، آرٹیکل یا رنگ لکھیں...',
  'Use ↑ ↓ to choose a result. Enter moves to the next field.': 'نتیجہ منتخب کرنے کے لیے ↑ ↓ استعمال کریں۔ اگلے خانے کے لیے Enter دبائیں۔',
  'Payment · split across methods': 'ادائیگی · مختلف طریقوں میں تقسیم',
  'Cash (optional)': 'نقد (اختیاری)',
  'Bank transfer (optional)': 'بینک ٹرانسفر (اختیاری)',
  'Cheque amount (optional)': 'چیک کی رقم (اختیاری)',
  'Cash + bank received': 'وصول شدہ نقد + بینک',
  'Pending cheque': 'زیرِ التوا چیک',
  'Uncovered balance': 'باقی رقم',
  'Khata due until cheque clears:': 'چیک کلیئر ہونے تک کھاتے کا بقایا:',
  'Due / cheque follow-up date': 'ادائیگی / چیک فالو اَپ کی تاریخ',
  'Current cart': 'موجودہ کارٹ',
  'suits': 'سوٹ',
  'Rate': 'قیمت',
  'Code': 'کوڈ',
  'Wholesale item': 'تھوک کی آئٹم',
  'Return item from this customer': 'اس گاہک کی آئٹم واپس کریں',
  'Make the bill first, then enter the item code. The original rate will be deducted.': 'پہلے بل بنائیں، پھر آئٹم کوڈ درج کریں۔ اصل قیمت منہا ہو جائے گی۔',
  'Item code': 'آئٹم کوڈ',
  'Quantity': 'تعداد',
  'Condition': 'حالت',
  'Add return': 'واپسی شامل کریں',
  'Return suits (total)': 'کل سوٹ واپسی',
  'Total amount (Rs.)': 'کل رقم (روپے)',
  'Total suits': 'کل سوٹ',
  'The return is more than this bill, so it cannot be saved. Lower the return amount.': 'واپسی اس بل سے زیادہ ہے، اس لیے بل محفوظ نہیں ہو سکتا۔ واپسی کی رقم کم کریں۔',
  'return': 'واپسی',
  'returns': 'واپسی',
  'Discount (Rs.)': 'رعایت (روپے)',
  'Your added items will appear here.': 'آپ کی شامل کردہ اشیاء یہاں نظر آئیں گی۔',
  'Return item from this customer': 'اس گاہک کی آئٹم واپس کریں',
  'Save & preview bill →': 'بل محفوظ کریں اور دیکھیں →',
  'Hold bill': 'بل روکیں',
  'Save quote': 'کوٹیشن محفوظ کریں',
  'Bills & receipts': 'بل اور رسیدیں',
  'Find a bill, reprint it, or process a return.': 'بل تلاش کریں، دوبارہ پرنٹ کریں یا واپسی درج کریں۔',
  'Search bill number or customer...': 'بل نمبر یا گاہک تلاش کریں...',
  '+ New sale': '+ نئی فروخت',
  'No bills match this search.': 'اس تلاش سے کوئی بل نہیں ملا۔',
  'View': 'دیکھیں',
  'Return': 'واپس کریں',
  'Stock & products': 'اسٹاک اور پروڈکٹس',
  'Every suit, colour and batch in one place.': 'ہر سوٹ، رنگ اور بیچ ایک جگہ۔',
  '+ Receive stock': '+ اسٹاک وصول کریں',
  'Available suits': 'دستیاب سوٹ',
  'Reserved': 'مختص',
  'Defective / quarantine': 'نقص زدہ / قرنطینہ',
  'Stock value': 'اسٹاک کی مالیت',
  'Stock Purchase Cost': 'اسٹاک کی خریداری کی لاگت',
  'Value at current selling prices': 'موجودہ فروخت کی قیمتوں پر مالیت',
  'Partial total: some available stock is excluded.': 'جزوی مجموعہ: کچھ دستیاب اسٹاک شامل نہیں ہے۔',
  'Missing or invalid selling price': 'فروخت کی قیمت موجود نہیں یا غلط ہے',
  'Invalid meters per Tan': 'تھان کی لمبائی میٹر میں غلط ہے',
  'Unknown batch': 'نامعلوم بیچ',
  'Unnamed product': 'بے نام مصنوعات',
  'Partial total: some stock has no selling price or valid tan length.': 'جزوی مجموعہ: کچھ اسٹاک کی فروخت کی قیمت یا تھان کی درست لمبائی موجود نہیں۔',
  'Purchase cost of stock currently on hand': 'موجودہ اسٹاک کی خریداری کی لاگت',
  'Print': 'پرنٹ کریں',
  'Receive stock': 'اسٹاک وصول کریں',
  'Add a supplier delivery to the stock ledger.': 'سپلائر کی ڈیلیوری اسٹاک لیجر میں شامل کریں۔',
  'New delivery': 'نئی ڈیلیوری',
  'Deliveries': 'ڈیلیوریز',
  'Purchased': 'خریداری',
  'Payments at receiving': 'وصولی کے وقت ادائیگیاں',
  'Supplier dues': 'سپلائر کے بقایاجات',
  'Save delivery & add stock': 'ڈیلیوری محفوظ کریں اور اسٹاک شامل کریں',
  'Daily open & closing': 'روزانہ آغاز اور اختتام',
  'Cash movements are calculated from saved sales, payments, refunds and expenses.': 'نقد کی نقل و حرکت محفوظ فروخت، ادائیگیوں، واپسیوں اور اخراجات سے شمار ہوتی ہے۔',
  '1. Daily opening': '1۔ دن کا آغاز',
  '2. Today’s movement': '2۔ آج کی نقل و حرکت',
  '3. Daily closing': '3۔ دن کا اختتام',
  'Enter the cash physically available before sales start.': 'فروخت شروع ہونے سے پہلے موجود نقد رقم درج کریں۔',
  'Opening cash in drawer': 'دراز میں ابتدائی نقد',
  'Opening note (optional)': 'ابتدائی نوٹ (اختیاری)',
  'Save daily opening': 'دن کا آغاز محفوظ کریں',
  'Expected drawer cash': 'دراز میں متوقع نقد',
  'Cash counted in drawer': 'دراز میں گنی گئی نقد رقم',
  'Cash removed / deposited (optional)': 'نکالی / جمع کرائی گئی نقد رقم (اختیاری)',
  'Closing note / difference reason (optional)': 'اختتامی نوٹ / فرق کی وجہ (اختیاری)',
  'Expected cash:': 'متوقع نقد:',
  'Difference after count:': 'گنتی کے بعد فرق:',
  'Enter actual cash to calculate': 'حساب کے لیے اصل نقد رقم درج کریں',
  'Save daily closing': 'دن کا اختتام محفوظ کریں',
  'Bank movement · ': 'بینک کی نقل و حرکت · ',
  'Business reports': 'کاروباری رپورٹس',
  'A clear picture of how the shop is doing.': 'دکان کی کارکردگی کا واضح خلاصہ۔',
  'Export sales CSV': 'فروخت کی CSV برآمد کریں',
  'Period': 'مدت',
  'Today': 'آج',
  'Last 7 days': 'گزشتہ 7 دن',
  'This month': 'اس ماہ',
  'Custom': 'حسبِ ضرورت',
  'From': 'از',
  'To': 'تک',
  'All dates': 'تمام تاریخیں',
  'Stock audit': 'اسٹاک آڈٹ',
  'Product / batch': 'پروڈکٹ / بیچ',
  'Rack': 'ریک',
  'On hand': 'موجود مقدار',
  'Stock value': 'اسٹاک کی مالیت',
  'Account balance audit': 'کھاتوں کے بیلنس کا آڈٹ',
  'Account': 'کھاتہ',
  'Stored balance': 'محفوظ بیلنس',
  'Ledger balance': 'لیجر بیلنس',
  'Income & spending': 'آمدنی اور خرچ',
  'Gross billed': 'کل بل شدہ',
  'Discounts': 'رعایتیں',
  'Returns on later return entries': 'بعد کی واپسیوں کی رقم',
  'Returns applied on bills': 'بل میں منہا کی گئی واپسی',
  'Estimated cost of goods': 'سامان کی تخمینی لاگت',
  'Estimated net result': 'تخمینی خالص نتیجہ',
  'Net sales after returns and bill discounts.': 'واپسیوں اور بل کی رعایت کے بعد خالص فروخت۔',
  'Supplier returns': 'سپلائر کو واپسی',
  'No supplier returns recorded.': 'سپلائر کو کوئی واپسی درج نہیں۔',
  'Record a return to supplier': 'سپلائر کو واپسی درج کریں',
  'Original purchase': 'اصل خریداری',
  'Reason': 'وجہ',
  'Defects & claims': 'نقائص اور کلیمز',
  'Record a new defect claim': 'نئے نقص کا کلیم درج کریں',
  'Record claim': 'کلیم درج کریں',
  'No claims recorded.': 'کوئی کلیم درج نہیں۔',
  'Cheque register': 'چیک رجسٹر',
  'Track pending, cleared and returned cheques against their accounts.': 'کھاتوں کے زیرِ التوا، کلیئر اور واپس شدہ چیک دیکھیں۔',
  'Add manual cheque': 'چیک دستی طور پر شامل کریں',
  'Incoming from customer': 'گاہک سے وصول شدہ',
  'Outgoing to supplier': 'سپلائر کو جاری کردہ',
  'Expected clearance': 'متوقع کلیئرنس',
  'Save cheque': 'چیک محفوظ کریں',
  'Mark cleared': 'کلیئر درج کریں',
  'Mark returned': 'واپس شدہ درج کریں',
  'Mark bounced': 'باؤنس درج کریں',
  'Nothing here yet.': 'ابھی یہاں کچھ نہیں۔',
  'Record multiple recoveries': 'متعدد وصولیاں درج کریں',
  'Save recoveries': 'وصولیاں محفوظ کریں',
  'Installment plans': 'قسطوں کے منصوبے',
  'Next due': 'اگلی ادائیگی',
  'Receive payment': 'ادائیگی وصول کریں',
  'View / print statement': 'اسٹیٹمنٹ دیکھیں / پرنٹ کریں',
  'New installment plan': 'نیا قسط پلان',
  'Total amount': 'کل رقم',
  'Number of installments': 'اقساط کی تعداد',
  'First due date': 'پہلی ادائیگی کی تاریخ',
  'New customer': 'نیا گاہک',
  'Save customer': 'گاہک محفوظ کریں',
  'Positive balance means customer owes the shop.': 'مثبت بیلنس کا مطلب ہے کہ گاہک نے دکان کو رقم دینی ہے۔',
  'Search by name...': 'نام سے تلاش کریں...',
  'No transactions recorded.': 'کوئی لین دین درج نہیں۔',
  'No stock batches linked.': 'کوئی اسٹاک بیچ منسلک نہیں۔',
  'Users & permissions': 'صارفین اور اجازتیں',
  'Administrators receive access to all areas.': 'منتظم کو تمام حصوں تک رسائی حاصل ہوتی ہے۔',
  'English': 'انگریزی',
  'اردو': 'اردو',
}

const additionalUrduMessages = {
  'Name': 'نام',
  'Password': 'پاس ورڈ',
  'Draft · 2026-09-28': 'ڈرافٹ · 2026-09-28',
  'Customer / retailer': 'گاہک / دکاندار',
  'Existing khata:': 'موجودہ کھاتہ:',
  'Pad invoice number (optional)': 'پیڈ انوائس نمبر (اختیاری)',
  'Mobile number': 'موبائل نمبر',
  'Market / shop location': 'مارکیٹ / دکان کا پتہ',
  'Add an item': 'آئٹم شامل کریں',
  'Item name, article or colour': 'آئٹم کا نام، آرٹیکل یا رنگ',
  'Use ↑ ↓ to choose a result. Enter moves to the next field.': 'نتیجہ منتخب کرنے کے لیے ↑ ↓ استعمال کریں۔ اگلے خانے کے لیے Enter دبائیں۔',
  'Payment · split across methods': 'ادائیگی · مختلف طریقوں میں تقسیم',
  'Cash + bank received': 'وصول شدہ نقد + بینک',
  'Uncovered balance': 'باقی رقم',
  'Khata due until cheque clears:': 'چیک کلیئر ہونے تک کھاتے کا بقایا:',
  'Current cart': 'موجودہ کارٹ',
  'suits': 'سوٹ',
  'Code': 'کوڈ',
  'Wholesale item': 'تھوک کی آئٹم',
  'Return item from this customer': 'اس گاہک کی آئٹم واپس کریں',
  'Make the bill first, then enter the item code. The original rate will be deducted.': 'پہلے بل بنائیں، پھر آئٹم کوڈ درج کریں۔ اصل قیمت منہا ہو جائے گی۔',
  'Total refund/credit amount:': 'واپسی / کریڈٹ کی کل رقم:',
  'Start with a bill number, or find the customer’s purchase.': 'بل نمبر سے شروع کریں یا گاہک کی خریداری تلاش کریں۔',
  'Find original bill': 'اصل بل تلاش کریں',
  'Customer name, phone, or bill number': 'گاہک کا نام، فون یا بل نمبر',
  'Select a bill to see its items, suppliers and returnable quantities.': 'آئٹمز، سپلائر اور واپسی کی مقدار دیکھنے کے لیے بل منتخب کریں۔',
  'Purchased:': 'خریداری:',
  'Return quantity': 'واپسی کی تعداد',
  'Refund adjustment': 'واپسی کی ایڈجسٹمنٹ',
  'No previous returns found.': 'پچھلی کوئی واپسی نہیں ملی۔',
  'Continue a draft, reserve stock, or convert a quotation.': 'ڈرافٹ جاری رکھیں، اسٹاک مختص کریں یا کوٹیشن تبدیل کریں۔',
  'Held': 'روکا گیا',
  'Quotation': 'کوٹیشن',
  'Resume draft': 'ڈرافٹ دوبارہ کھولیں',
  'Every suit, colour and batch in one place.': 'ہر سوٹ، رنگ اور بیچ ایک جگہ۔',
  'Available suits': 'دستیاب سوٹ',
  'Add a supplier delivery to the stock ledger.': 'سپلائر کی ڈیلیوری اسٹاک لیجر میں شامل کریں۔',
  'Deliveries': 'ڈیلیوریز',
  'Purchased': 'خریداری',
  'Payments at receiving': 'وصولی کے وقت ادائیگیاں',
  'Supplier dues': 'سپلائر کے بقایاجات',
  'Every suit, colour and batch in one place.': 'ہر سوٹ، رنگ اور بیچ ایک جگہ۔',
  'Daily expenses and personal withdrawals in one simple list.': 'روزانہ اخراجات اور ذاتی نکاسی ایک فہرست میں۔',
  'Add expense': 'اخراجات شامل کریں',
  'Expenses & finance': 'اخراجات اور مالیات',
  'Personal withdrawals': 'ذاتی نکاسی',
  'Cash expenses': 'نقد اخراجات',
  'Paid to': 'جسے ادا کیا',
  'Entry type': 'اندراج کی قسم',
  'Shop expense': 'دکان کا خرچ',
  'Personal drawing': 'ذاتی نکاسی',
  'Family drawing': 'خاندانی نکاسی',
  'Account transfer': 'کھاتے کی منتقلی',
  'From account (transfers)': 'کس کھاتے سے (منتقلی)',
  'To account (transfers)': 'کس کھاتے میں (منتقلی)',
  'Record a new defect claim': 'نئے نقص کا کلیم درج کریں',
  'e.g. Torn fabric, print defect': 'مثلاً پھٹا کپڑا، پرنٹ کا نقص',
  'Record a return to supplier': 'سپلائر کو واپسی درج کریں',
  'e.g. Colour mismatch, damaged batch': 'مثلاً رنگ میں فرق، خراب بیچ',
  'Customer returns': 'گاہک کی واپسی',
  'Previous returns': 'پچھلی واپسی',
  'No supplier returns recorded.': 'سپلائر کو کوئی واپسی درج نہیں۔',
  'Receive a new delivery': 'نئی ڈیلیوری وصول کریں',
  'Payment to supplier': 'سپلائر کو ادائیگی',
  'Save delivery & add stock': 'ڈیلیوری محفوظ کریں اور اسٹاک شامل کریں',
  'Cash movements are calculated from saved sales, payments, refunds and expenses.': 'نقد کی نقل و حرکت محفوظ فروخت، ادائیگیوں، واپسیوں اور اخراجات سے شمار ہوتی ہے۔',
  'Enter the cash physically available before sales start.': 'فروخت شروع ہونے سے پہلے موجود نقد رقم درج کریں۔',
  'Opening note (optional)': 'ابتدائی نوٹ (اختیاری)',
  'Expected drawer cash': 'دراز میں متوقع نقد',
  'Cash counted in drawer': 'دراز میں گنی گئی نقد رقم',
  'Cash removed / deposited (optional)': 'نکالی / جمع کرائی گئی نقد رقم (اختیاری)',
  'Closing note / difference reason (optional)': 'اختتامی نوٹ / فرق کی وجہ (اختیاری)',
  'Enter actual cash to calculate': 'حساب کے لیے اصل نقد رقم درج کریں',
  'Business reports': 'کاروباری رپورٹس',
  'A clear picture of how the shop is doing.': 'دکان کی کارکردگی کا واضح خلاصہ۔',
  'Export sales CSV': 'فروخت کی CSV برآمد کریں',
  'Gross billed': 'کل بل شدہ',
  'Returns on later return entries': 'بعد کی واپسیوں کی رقم',
  'Returns applied on bills': 'بل میں منہا کی گئی واپسی',
  'Estimated cost of goods': 'سامان کی تخمینی لاگت',
  'Estimated net result': 'تخمینی خالص نتیجہ',
  'Sales by supplier': 'سپلائر کے لحاظ سے فروخت',
  'Net sales after returns and bill discounts.': 'واپسیوں اور بل کی رعایت کے بعد خالص فروخت۔',
  'Bank movement · 2026-10-01': 'بینک کی نقل و حرکت · 2026-10-01',
  'Money in': 'بینک میں آمد',
  'Net bank movement': 'بینک کی خالص نقل و حرکت',
  'Cheque / bank': 'چیک / بینک',
  'Supplier cheques – given': 'سپلائر کو جاری کردہ چیک',
  'Customer cheques – received': 'گاہک سے وصول شدہ چیک',
  'Track pending, cleared and returned cheques against their accounts.': 'کھاتوں کے زیرِ التوا، کلیئر اور واپس شدہ چیک دیکھیں۔',
  'Record cash payment': 'نقد ادائیگی درج کریں',
  'Record cash received': 'وصول شدہ نقد درج کریں',
  'To pay · Dena hai': 'ادا کرنا ہے',
  'To receive · Lena hai': 'وصول کرنا ہے',
  'Advance paid': 'ایڈوانس ادا شدہ',
  'No stock batches linked.': 'کوئی اسٹاک بیچ منسلک نہیں۔',
  'No transactions recorded.': 'کوئی لین دین درج نہیں۔',
  'View / print statement': 'اسٹیٹمنٹ دیکھیں / پرنٹ کریں',
  'No account entries recorded.': 'کھاتے میں کوئی اندراج موجود نہیں۔',
  'Statement': 'اسٹیٹمنٹ',
  'Print statement': 'اسٹیٹمنٹ پرنٹ کریں',
  'Wholesale clothing · Sales receipt': 'تھوک ملبوسات · فروخت کی رسید',
  'Pad invoice:': 'پیڈ انوائس:',
  'Customer:': 'گاہک:',
  'Cash / bank:': 'نقد / بینک:',
  'Due at sale:': 'فروخت کا بقایا:',
  'Pending cheque:': 'زیرِ التوا چیک:',
  'Payment due:': 'ادائیگی کی تاریخ:',
  'Shukriya! Apna bill sambhal kar rakhein.': 'شکریہ! اپنا بل سنبھال کر رکھیں۔',
  'No bills match this search.': 'اس تلاش سے کوئی بل نہیں ملا۔',
  'No claims recorded.': 'کوئی کلیم درج نہیں۔',
  'Choose the original sale for this return.': 'اس واپسی کے لیے اصل فروخت منتخب کریں۔',
  'No bills match': 'کوئی بل نہیں ملا',
  'Nothing here yet. Held orders and drafts will appear here.': 'ابھی یہاں کچھ نہیں۔ روکے گئے آرڈرز اور ڈرافٹس یہاں نظر آئیں گے۔',
  'Add at least one item before saving the sale.': 'فروخت محفوظ کرنے سے پہلے کم از کم ایک آئٹم شامل کریں۔',
  'Not enough available stock': 'دستیاب اسٹاک کافی نہیں',
  'Rs.': 'روپے',
  'e.g. 1042': 'مثلاً 1042',
  'quantity': 'تعداد',
  'Add to cart →': 'کارٹ میں شامل کریں ←',
  'Design by Crown Software House.': 'ڈیزائن: کراون سافٹ ویئر ہاؤس',
  'Application language': 'ایپ کی زبان',
  'Save language': 'زبان محفوظ کریں',
  'Saving…': 'محفوظ ہو رہا ہے…',
  'Language could not be saved.': 'زبان محفوظ نہیں ہو سکی۔',
  'Export a copy of the shop database or restore a previously exported backup. Restoring replaces the server data.': 'دکان کے ڈیٹا کی نقل برآمد کریں یا پہلے سے برآمد شدہ بیک اپ بحال کریں۔ بحالی سے سرور کا موجودہ ڈیٹا تبدیل ہو جائے گا۔',
  'Try product input': 'پروڈکٹ ان پٹ آزمائیں',
  'Use these product codes with a keyboard-emulating scanner. Enter a code followed by Enter while the New Sale screen is open.': 'یہ پروڈکٹ کوڈ کی بورڈ جیسے اسکینر سے آزمائیں۔ نئی فروخت کی اسکرین کھلی ہو تو کوڈ اسکین کرکے Enter دبائیں۔',
  'Sales & bills': 'فروخت اور بل',
  'Stock & receiving': 'اسٹاک اور وصولی',
  'Customer accounts': 'گاہک کے کھاتے',
  'Returns': 'واپسی',
  'Held orders': 'روکے گئے آرڈرز',
  'Finance & closing': 'مالیات اور روزانہ اختتام',
  'Shop settings': 'دکان کی ترتیبات',
  'Clear all items and payment amounts from this sale?': 'کیا اس فروخت سے تمام اشیاء اور ادائیگی کی رقوم صاف کر دیں؟',
  'MANAGE YOUR BUSINESS': 'کاروبار کا انتظام',
  'SHOP MANAGEMENT': 'دکان کا انتظام',
  'Open navigation': 'مینو کھولیں',
  'Close navigation': 'مینو بند کریں',
  'Main navigation': 'مرکزی مینو',
  'Actions': 'کارروائیاں',
  'Added return items': 'واپسی کی شامل کردہ اشیاء',
  'Close details': 'تفصیل بند کریں',
  'admin': 'منتظم',
  'staff': 'عملہ',
  'paid': 'ادا شدہ',
  'credit': 'ادھار',
  'quotation': 'کوٹیشن',
  'held': 'روکا گیا',
}

const arabic = /[\u0600-\u06FF]/
const skipped = 'script,style,svg,textarea,[data-no-translate]'
// What each text node said in English, and what we put in its place.
const textRecords = new WeakMap()
const attributeRecords = new WeakMap()
const optionValues = new WeakSet()

const lookUp = (text) => urduMessages[text] ?? additionalUrduMessages[text] ?? moreUrduMessages[text]

const patterns = Object.entries(moreUrduMessages).filter(([english]) => /[#~]/.test(english)).map(([english, urdu]) => ({
  urdu,
  find: new RegExp(`^${english.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/#/g, '((?:Rs\\.\\s*)?[\\d,.]+)').replace(/~/g, '(.+?)')}$`),
}))
const found = new Map()

export function translationFor(english) {
  const text = english.replace(/\s+/g, ' ').trim()
  if (!found.has(text)) {
    if (found.size > 5000) found.clear()
    found.set(text, findTranslation(text))
  }
  return found.get(text)
}

function findTranslation(text) {
  if (!/[a-z]/i.test(text)) return null
  const direct = lookUp(text)
  if (direct) return direct
  const ending = text.match(/^(.+?)\s*([:*]|→|…|\.\.\.)$/)
  if (ending && lookUp(ending[1])) return `${lookUp(ending[1])}${ending[2] === '*' ? ' *' : ending[2]}`
  for (const { find, urdu } of patterns) {
    const parts = text.match(find)
    if (parts) { let next = 1; return urdu.replace(/[#~](\d)?/g, (_, place) => `\u2068${parts[place || next++] ?? ''}\u2069`) }
  }
  // "2 bills · Rs. 500" is put together from the pieces that are known.
  if (text.includes(' · ')) {
    const pieces = text.split(' · ')
    const urdu = pieces.map((piece) => /^Rs\./.test(piece) ? null : translationFor(piece))
    if (urdu.some(Boolean)) return pieces.map((piece, index) => urdu[index] || piece).join(' · ')
  }
  let match = text.match(/^Rs\.\s*(.+)$/)
  if (match) return `روپے ${match[1]}`
  match = text.match(/^No bills match "(.*)"\.$/)
  if (match) return `اس تلاش سے کوئی بل نہیں ملا: "${match[1]}"`
  return null
}

const isAmount = (text) => /^[−-]?\s*Rs\.?\s*[−-]?[\d,.]*$/.test(text.trim())

export function inLanguage(english, language) {
  const urdu = isAmount(english) && language === 'en' ? null : translationFor(english)
  if (!urdu) return english
  if (language === 'ur') return urdu
  // "Balance: Rs. 500" reads "Balance · بقایا: Rs. 500", so the value is not said twice.
  const [, label, value] = english.match(/^([^:]{2,60}):\s+(\S[\s\S]*)$/) || []
  if (label && lookUp(label.trim())) return `${label} · \u2067${lookUp(label.trim())}\u2069: ${value}`
  // The Urdu is isolated so dates, amounts and brackets beside it stay in reading order.
  const { body, ending } = splitEnding(english)
  return `${body} · \u2067${urdu.replace(/^[+←·]\s*/, '').replace(/\s*[:→]$/, '')}\u2069${ending}`
}

function splitEnding(english) {
  const [, body, ending] = english.trimEnd().match(/^([\s\S]*?)(\s*[:→])?$/)
  return { body, ending: ending || '' }
}

const englishOf = (node) => {
  const record = textRecords.get(node)
  return record && node.nodeValue === record.shown ? record.english : node.nodeValue || ''
}

function showText(node, english, shown) {
  if (shown === english) textRecords.delete(node)
  else textRecords.set(node, { english, shown })
  if (node.nodeValue !== shown) node.nodeValue = shown
}

const hasOwnUrdu = (parent) => {
  if (parent.closest('[dir="rtl"]:not(html)')) return true
  const beside = [...parent.children, parent.nextElementSibling, parent.previousElementSibling]
  return beside.some((element) => element?.getAttribute('dir') === 'rtl')
    || [...parent.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && arabic.test(englishOf(node)))
}

function translateParent(parent, language) {
  if (!parent || parent.closest(skipped)) return
  const runs = []
  let run = null
  for (const node of parent.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE) { run = null; continue }
    if (!run) runs.push(run = [])
    run.push(node)
  }
  if (!runs.length) return
  const keepEnglish = language === 'en' && hasOwnUrdu(parent)
  // An option without a value is read back by its text, so its English text becomes the value.
  if (parent.tagName === 'OPTION' && (!parent.hasAttribute('value') || optionValues.has(parent))) {
    optionValues.add(parent)
    const value = runs.flat().map(englishOf).join('').trim()
    if (parent.getAttribute('value') !== value) parent.setAttribute('value', value)
  }
  for (const nodes of runs) {
    const english = nodes.map(englishOf)
    const whole = english.join('')
    const labelled = language === 'en' && nodes.length > 1 && /[:.]$/.test(english[0].trim()) && translationFor(english[0])
    const shown = keepEnglish ? whole : inLanguage(whole.trim(), language)
    if (keepEnglish || labelled || shown === whole.trim()) {
      nodes.forEach((node, index) => {
        const own = english[index]
        // Beside a live value, English mode translates only the label in front of it.
        const alone = !keepEnglish && nodes.length > 1 && (language === 'ur' || labelled && index === 0) ? inLanguage(own.trim(), language) : own.trim()
        showText(node, own, own.trim() ? own.replace(own.trim(), () => alone) : own)
      })
      continue
    }
    const before = whole.match(/^\s*/)[0]
    const after = whole.match(/\s*$/)[0]
    const last = nodes.length - 1
    nodes.forEach((node, index) => {
      if (language === 'ur') showText(node, english[index], index === last ? `${before}${shown}${after}` : '')
      else if (index !== last) showText(node, english[index], english[index])
      else {
        const { body } = splitEnding(whole.trim())
        const own = splitEnding(english[index]).body
        showText(node, english[index], `${own}${shown.slice(body.length)}${after}`)
      }
    })
  }
}

function translateAttribute(element, attribute, language) {
  const current = element.getAttribute(attribute)
  if (!current || element.closest(skipped) && element.tagName !== 'TEXTAREA') return
  let records = attributeRecords.get(element)
  if (!records) attributeRecords.set(element, records = new Map())
  const record = records.get(attribute)
  const english = record && current === record.shown ? record.english : current
  // Screen readers get one language.
  const shown = attribute === 'aria-label' && language === 'en' || arabic.test(english) ? english : inLanguage(english, language)
  records.set(attribute, { english, shown })
  if (current !== shown) element.setAttribute(attribute, shown)
}

const translatedAttributes = ['placeholder', 'title', 'aria-label']

function translateTree(root, language) {
  if (!(root instanceof Element)) return
  for (const element of [root, ...root.querySelectorAll('*')]) {
    translateParent(element, language)
    for (const attribute of translatedAttributes) translateAttribute(element, attribute, language)
  }
}

export function useDocumentLanguage(language) {
  useEffect(() => {
    const isUrdu = language === 'ur'
    document.documentElement.lang = isUrdu ? 'ur' : 'en'
    document.documentElement.dir = isUrdu ? 'rtl' : 'ltr'
    translateTree(document.body, language)

    const observer = new MutationObserver((mutations) => {
      const parents = new Set()
      for (const mutation of mutations) {
        if (mutation.type === 'attributes') translateAttribute(mutation.target, mutation.attributeName, language)
        else if (mutation.type === 'characterData') parents.add(mutation.target.parentElement)
        else {
          parents.add(mutation.target)
          mutation.addedNodes.forEach((node) => { if (node.isConnected) translateTree(node, language) })
        }
      }
      parents.forEach((parent) => { if (parent?.isConnected) translateParent(parent, language) })
    })
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: translatedAttributes })

    const { confirm, alert } = window
    window.confirm = (message) => confirm.call(window, inLanguage(String(message ?? ''), language))
    window.alert = (message) => alert.call(window, inLanguage(String(message ?? ''), language))
    return () => { observer.disconnect(); window.confirm = confirm; window.alert = alert }
  }, [language])
}
