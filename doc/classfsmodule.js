
// const fs = require('fs');

// class A {

//     constructor(){  
        
//         this.raw = fs.readFileSync('../doc/data.json', 'utf-8');
//         this.data = this.raw ? JSON.parse(this.raw) : {};
//         console.log("Initial Data:", this.data);

//     }
    
//     generateId(category) {
//     if (!this.data[category] || this.data[category].length === 0) {
//         return 1;
//     }

//     let ids = this.data[category].map(item => Number(item.id));
//     return Math.max(...ids) + 1;
//     }
     
// }

// class B extends A {

//      addItem(category, item) {
    
//       if (!this.data[category]) {
//         data[category] = [];
//       }
    
//       let newItem = {
//         id: this.generateId(category),
//         ...item
//       };
    
//       this.data[category].push(newItem);
    
//       console.log("Added:", newItem);
//     }
    
    
//     // EDIT ITEM (using spread)
//      editItem(category, id, newData) {
    
//       let index = this.data[category]?.findIndex(i => Number(i.id) === Number(id));
    
//       if (index === -1 || index === undefined) {
//         console.log("Item not found");
//         return;
//       }
    
//       let old = this.data[category][index];
    
//       let updated = {
//         ...old,
//         ...newData,
//         id: Number(old.id) // keep ID unchanged
//       };
    
//       this.data[category][index] = updated;
    
//       console.log("Updated:", updated);
//     }
    
    
//     // DELETE ITEM (using spread style)
//      deleteItem(category, id) {
    
//       if (!this.data[category]) {
//         console.log("Category not found");
//         return;
//       }
    
//       let before = this.data[category].length;
    
//       this.data[category] = this.data[category].filter(i => Number(i.id) !== Number(id));
    
//       let after = this.data[category].length;
    
//       if (before === after) {
//         console.log("Item not found");
//       } else {
//         console.log("Deleted:", id);
//       }
//     }

// }

// // OPERATIONS
    
//     let obj = new B();
//     // ADD
//     obj.addItem("vegetables", { name: "tomato", price: 30, weight: "1kg" });
//     obj.addItem("fruits", { name: "Mango", price: 100, weight: "1kg" });
    
//     // EDIT
//     obj.editItem("fruits", 1, { price: 100 });
    
//     // DELETE
//     obj.deleteItem("vegetables", 2);
    
     
//     // WRITE BACK TO FILE
//     fs.writeFileSync('../doc/data.json', JSON.stringify(obj.data, null, 1));
    
//     console.log("Final Data:", obj.data);
//     console.log("File updated successfully");.
