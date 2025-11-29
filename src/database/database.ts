
import SQLite from 'react-native-sqlite-storage';
const db = SQLite.openDatabase(
    {name: 'secureNotes.db',location:'default'},
    ()=>console.log("Database opened"),
    error=>console.log("Error",error)
);

export const initDB=()=>{
    db.transaction(tx=>{
        // tx.executeSql('DROP TABLE IF EXISTS users;');
        tx.executeSql(
            'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT, email TEXT, password TEXT);'
        );
    })
}

export const insertUser = (name:string, email:string,password:string)=>{
    db.transaction(tx=>{
        tx.executeSql("INSERT INTO users (name,email,password) VALUES(?,?,?);",[name,email,password])
    })
}

export const getUser =(email:string, callback:(user:any)=>void)=>{
    db.transaction(tx=>{
        tx.executeSql('SELECT * FROM users WHERE email=?;',[email],(tx,results)=>{
            if(results.rows.length>0){
                callback(results.rows.item(0))
                console.log(results.rows.item(0))
            }
            else{
                callback(null)
            }
        })
    })
}

export const getAllUsers = (callback: (users: any[]) => void) => {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM users;', [], (tx, results) => {
      const rows = results.rows;
      let users: any[] = [];
      for (let i = 0; i < rows.length; i++) {
        users.push(rows.item(i)); // Each row is a user object
      }
      callback(users);
    });
  });
};

// export const clearUsers = () => {
//   db.transaction(tx => {
//     tx.executeSql('DELETE FROM users;'); // Removes all rows
//   });
// };
