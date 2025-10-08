//toString(): تبدیل آرایه به رشته و تنها ضعف آن این است که یک رشته خالی برمی گرداند و برای جیسون و ساختارهای پیچیده مناسب نیست
const a = [1,2,3];
console.log(a.toString());
console.log(typeof(a.toString()));


const b = ["1", "[2,3]", "4"];
console.log(b.toString());
console.log(b[0].toString());
console.log(typeof(b.toString()));

const c = [1, null, undefined, 4];
console.log(c.toString());

//toLocalString: جهت چاپ مقادیر عناصر آرایه با استاندارد خاص-مناسب در کار با اعداد و ارقام برای نمایس با جداکننده 3 رقم
const arr = [1234567.89, new Date('2024-03-10T00:00:00Z')];
console.log(arr.toLocaleString('en-US'));
console.log(arr.toLocaleString('ar-EG'));
console.log(arr.toLocaleString('fa-IR'));


//Object.defineProperty: متدی است که به ما اجازه می دهد یک پراپرتی جدید بسازیم یا رفتار یک پراپرتی موجود را دقیقا کنترل کنیم(مثل قابل تغییر بودن، قابل حذف بودن

const obj = {};
console.log(obj);

Object.defineProperty(obj, "x" , {
    value: 20,
    writable: false, //قابل تغییر بودن مقدار ==>true: می تونی پراپرتی رو تغییر بدی. false: مقدارش ثابت میشه و نمی تونی تغییر بدی
    enumerable: true, //قابل دیده شدن در پیمایش ==> true: توی حلقه ها دیده میشه . false: مخفی میشه و توی لیست کلیدها نمیاد
    configurable: true //قابل حذف یا تغییر بودن تعریف ==> true: می تونی اون پراپرتی رو حذف کنی یا دوباره تغییر بدی. false: نه می تونی حذفش کنی و نه تنظیماتش رو عوض کنی
});

obj.x = 30
console.log(obj);

//----تمرین---
const obj1 = {z:9};
obj1.a=2;
obj1['b']='Mohammad';
// Object.defineProperty(obj1, 'c' , {value:3, enumerable:false});
// Object.defineProperty(obj1, 'd', {value:5, enumerable:true});
Object.defineProperties(obj1, {c:{value:3,enumerable:false}, d:{value:5, enumerable:true}});
console.log(obj1);

//Object.keys(obj): یک آرایه از کلیدهای قابل شمارش آبجکت بر می گردونه
//کاربرد: بخشی از داده رو (ایتریت) کنیم، یعنی وقتی می خوای روی کلیدهای یک آبجکت یکی یکی حلقه بزنیم و ازشون استفاده کنیم
console.log(Object.keys(obj1));
console.log((Object.values(obj1)));

//Primitive Data Type(دیتا تایپهایی که ساده و پایه ای هست): قابل شکستن به بخش های کوچکتر نیست
//مستقیما یک مقدار رو نگه میداره، نه یک مجموعه یا ساختار پیچیده.وقتی به متغیر دیگه ای بدی، کپی مقدار میشه(نه رفرنس).مانند:
//String,number,boolean,null,undefined,bigint,symbol

//Symbol: یک نوع داده ی اولیه در جاوااسکریپت است که همیشه یکتا ساخته میشه و معمولا برای تعریف کلیدهای خاص در آبجکت ها استفاده می شود تا با کلیدهای دیگر تداخل نکند.
const sym1 = Symbol('id');
const sym2 = Symbol('id');
console.log(sym1 === sym2); //false

obj1[sym1] = 'hidden';
console.log(Object.keys(obj1));

//Object.getOwnPropertyNames: متدی است که همه اسمهای پراپرتیهای خود آبجکت Own، حتی غیرقابل شمارش ولی سیمبلها را برنمی گرداند
//Own: یعنی پراپرتی هایی که مستقیما روی خود آبجکت تعریف شده اند، نه اینکه از والد به ارث رسیده باشند

console.log(Object.getOwnPropertyNames(obj1)); //خروجی :[ 'z', 'a', 'b', 'c', 'd' ]
console.log(Object.getOwnPropertySymbols(obj1)); // خروجی : [ Symbol(id) ]

//delete object.property: کارش اینه که یک پراپرتی را از روی آبجکت حذف کنه و اگر موفق بشه مقدار True بر میگردونه
//و اگر نتونه مثل پراپرتی های غیر قابل حذف مقدار false  بر میگردونه
console.log(delete obj1.a); //true
console.log(obj1.a); //undefined

Object.defineProperty(obj1, 'b' , {configurable: false});
console.log(delete obj1.b); //false

//Part 242 : 6:06 assign









