// const fs = require('fs');

// //  PARENT CLASS
// class A {

//   static readData() {
//     let raw = fs.readFileSync('../doc/data.json', 'utf-8');
//     return raw ? JSON.parse(raw) : {};
//   }

//   static writeData(data) {
//     fs.writeFileSync('../doc/data.json', JSON.stringify(data, null, 2));
//     console.log("File updated successfully");
//   }
// }


// //  CHILD CLASS (INHERITS)
// class B extends A {

//   static generateId(data, category) {
//     if (!data[category] || data[category].length === 0) {
//       return 1;
//     }

//     let ids = data[category].map(item => Number(item.id));
//     return Math.max(...ids) + 1;
//   }

//   static addItem(data, category, item) {
//     if (!data[category]) {
//       data[category] = [];
//     }

//     let newItem = {
//       id: this.generateId(data, category),
//       ...item
//     };

//     data[category].push(newItem);
//     console.log("Added:", newItem);
//   }

//   static editItem(data, category, id, newData) {
//     let index = data[category]?.findIndex(i => Number(i.id) === Number(id));

//     if (index === -1 || index === undefined) {
//       console.log("Item not found");
//       return;
//     }

//     let old = data[category][index];

//     let updated = {
//       ...old,
//       ...newData,
//       id: Number(old.id)
//     };

//     data[category][index] = updated;
//     console.log("Updated:", updated);
//   }

//   static deleteItem(data, category, id) {
//     if (!data[category]) {
//       console.log("Category not found");
//       return;
//     }

//     let before = data[category].length;

//     data[category] = data[category].filter(i => Number(i.id) !== Number(id));

//     let after = data[category].length;

//     if (before === after) {
//       console.log("Item not found");
//     } else {
//       console.log("Deleted:", id);
//     }
//   }
// }


// //  USAGE (Using Inheritance)

// let data = B.readData();   // inherited from FileManager

// B.addItem(data, "vegetables", { name: "tomato", price: 30 });
// B.addItem(data, "fruits", { name: "Mango", price: 100 });

// B.editItem(data, "fruits", 1, { price: 120 });

// B.deleteItem(data, "vegetables", 2);

// B.writeData(data);  // inherited

// console.log("Final Data:", data);.