
import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
    {name:'simpleNotes.db',location:'default'},
    ()=>console.log("Database created"),
    error=>console.log("error",error)
)

export const initDB = ()=>{
    db.transaction(tx=>{
        tx.executeSql(
            'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, age INTEGER)',
            [],
            ()=>console.log('users table is ready'),
            error=>console.log("eorror",error)
        )
    })
}

export const insertUser = (name:string,age:number,callback?:()=>void)=>{
    db.transaction(tx=>{
        tx.executeSql(
            'INSERT INTO users (name, age) VALUES(?,?)',
            [name,age],
            ()=>{
                console.log('user inserted');
                if(callback) callback();
            },
            error=>console.log("errror",error)
        )
    })
}

export const getAllUsers =(callback:(users: any[])=>void)=>{
    db.transaction(tx=>{
        tx.executeSql(
            'SELECT * FROM users;',
            [],
            (tx,results)=>{
                const rows = results.rows;
                let users: any[] = [];
                for(let i=0; i<rows.length; i++){
                    users.push(rows.item(i))
                }
                callback(users)
            }
        )
    })
}

