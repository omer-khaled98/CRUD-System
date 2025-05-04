
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let count = document.getElementById("count");
let category = document.getElementById("category");
let creat = document.getElementById("creat");
let deletall = document.getElementById("deletall");
let total = document.getElementsByClassName("total")[0];
let table = document.getElementById("table");
let search = document.getElementById("search");

let datapro;
let mood = "create";
let temp;

// تحميل البيانات من localStorage
if (localStorage.pro != null) {
  datapro = JSON.parse(localStorage.pro);
} else {
  datapro = [];
}

// حساب الإجمالي
function totalShow() {
  if (price.value && taxes.value && ads.value) {
    let to = +price.value + +taxes.value + +ads.value - (+discount.value || 0);
    total.innerHTML = to.toFixed(2);
    total.style.backgroundColor = "green";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "rgb(114, 12, 12)";
  }
}

// التحقق من صحة البيانات
function validation() {
  if (
    title.value &&
    price.value > 0 &&
    count.value > 0 &&
    count.value <= 1000
  ) {
    creat.removeAttribute("disabled");
  } else {
    creat.setAttribute("disabled", "");
  }
  totalShow();
}
[title, price, taxes, ads, discount, count].forEach((field) =>
  field.addEventListener("input", validation)
);

// لو حابب تجمع حساب الإجمالي فورًا عند تغيّر السعر/ضرائب/إعلانات/خصم:
[price, taxes, ads, discount].forEach((field) =>
  field.addEventListener("input", totalShow)
);
validation();
// إنشاء منتج جديد أو تحديث منتج
creat.onclick = function () {
  let newPro = {
    title: title.value.toLocaleLowerCase(),
    price: price.value,
    taxes: taxes.value || 0,
    ads: ads.value || 0,
    discount: discount.value || 0,
    count: count.value,
    category: category.value.toLocaleLowerCase() || "unknown",
    total: total.innerHTML,
  };

  if (mood === "update") {
    datapro[temp] = newPro;
    mood = "create";
    creat.innerHTML = "Create";
    count.style.display = "block";
  } else {
    if (newPro.count > 1) {
      for (let i = 0; i < newPro.count; i++) {
        datapro.push(newPro);
      }
    } else {
      datapro.push(newPro);
    }
  }

  localStorage.setItem("pro", JSON.stringify(datapro));
  addProduct();
  clearData();
};

// تنظيف الحقول بعد الإضافة
function clearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  count.value = "";
  category.value = "";
  total.innerHTML = "";
  total.style.backgroundColor = "rgb(114, 12, 12)";
}

// عرض المنتجات في الجدول
function addProduct() {
  validation();
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discount}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].category}</td>
        <td><button onclick="updateData(${i})">Update</button></td>
        <td><button onclick="deleteItem(${i})">Delete</button></td>
      </tr>`;
  }
  document.getElementById("tbody").innerHTML = table;

  deletall.innerHTML = `Delete All (${datapro.length})`;
  if (datapro.length > 0) {
    deletall.removeAttribute("disabled");
  } else {
    deletall.setAttribute("disabled", "");
  }
}

// حذف عنصر واحد
function deleteItem(i) {
  datapro.splice(i, 1);
  localStorage.setItem("pro", JSON.stringify(datapro));
  addProduct();
}

// حذف جميع العناصر
deletall.onclick = function () {
  if (confirm("هل أنت متأكد من حذف جميع المنتجات؟")) {
    datapro = [];
    localStorage.setItem("pro", JSON.stringify(datapro));
    addProduct();
    clearData();
  }
};

// تحديث منتج
function updateData(i) {
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  category.value = datapro[i].category;
  count.style.display = "none";
  creat.innerHTML = "Update";
  mood = "update";
  temp = i;
  totalShow();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// البحث
let searchMood = "title";

search.oninput = function () {
  searchOn(search.value.toLowerCase());
};

function searchOn(value) {
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    if (
      (searchMood === "title" && datapro[i].title.includes(value)) ||
      (searchMood === "category" && datapro[i].category.includes(value))
    ) {
      table += `
        <tr>
          <td>${i + 1}</td>
          <td>${datapro[i].title}</td>
          <td>${datapro[i].price}</td>
          <td>${datapro[i].taxes}</td>
          <td>${datapro[i].ads}</td>
          <td>${datapro[i].discount}</td>
          <td>${datapro[i].total}</td>
          <td>${datapro[i].category}</td>
          <td><button onclick="updateData(${i})">Update</button></td>
          <td><button onclick="deleteItem(${i})">Delete</button></td>
        </tr>`;
    }
  }
  document.getElementById("tbody").innerHTML = table;
}

document.getElementById("shtitle").onclick = function () {
  search.placeholder = "Search by title";
  searchMood = "title";
  search.focus();
};

document.getElementById("shcategory").onclick = function () {
  search.placeholder = "Search by category";
  searchMood = "category";
  search.focus();
};

// تحديث الجدول عند التحميل
addProduct();
