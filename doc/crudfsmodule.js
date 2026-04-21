// const fs = require('fs');

// // READ JSON FILE
// let raw = fs.readFileSync('../doc/data.json', 'utf-8');
// let data = raw ? JSON.parse(raw) : {};

// console.log("Initial Data:", data);


// // AUTO ID
// function generateId(category) {
//   if (!data[category] || data[category].length === 0) {
//     return 1;
//   }

//   let ids = data[category].map(item => Number(item.id));
//   return Math.max(...ids) + 1;
// }


// // ADD ITEM (using spread)
// function addItem(category, item) {

//   if (!data[category]) {
//     data[category] = [];
//   }

//   let newItem = {
//     id: generateId(category),
//     ...item
//   };

//   data[category].push(newItem);

//   console.log("Added:", newItem);
// }


// // EDIT ITEM (using spread)
// function editItem(category, id, newData) {

//   let index = data[category]?.findIndex(i => Number(i.id) === Number(id));

//   if (index === -1 || index === undefined) {
//     console.log("Item not found");
//     return;
//   }

//   let old = data[category][index];

//   let updated = {
//     ...old,
//     ...newData,
//     id: Number(old.id) // keep ID unchanged
//   };

//   data[category][index] = updated;

//   console.log("Updated:", updated);
// }


// // DELETE ITEM (using spread style)
// function deleteItem(category, id) {

//   if (!data[category]) {
//     console.log("Category not found");
//     return;
//   }

//   let before = data[category].length;

//   data = {
//     ...data,
//     [category]: data[category].filter(i => Number(i.id) !== Number(id))
//   };

//   let after = data[category].length;

//   if (before === after) {
//     console.log("Item not found");
//   } else {
//     console.log("Deleted:", id);
//   }
// }


// // OPERATIONS


// // ADD
// addItem("vegetables", { name: "tomato", price: 30, weight: "1kg" });
// addItem("fruits", { name: "Mango", price: 100, weight: "1kg" });

// // EDIT
// editItem("fruits", 1, { price: 100 });

// // DELETE
// deleteItem("vegetables", 2);


// // WRITE BACK TO FILE
// fs.writeFileSync('../doc/data.json', JSON.stringify(data, null, 1));

// console.log("Final Data:", data);
// console.log("File updated successfully");.