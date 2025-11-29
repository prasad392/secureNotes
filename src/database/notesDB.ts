import SQLite from 'react-native-sqlite-storage';
const db = SQLite.openDatabase(
    {name:'notesSecure',location:'default'},
    ()=>console.log('Database created'),
    error => console.log('Error',error)
)

export const initDB=()=>{
    db.transaction(tx=>{
        tx.executeSql(
            'CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, content TEXT);',
            [],
            ()=>console.log("notes table ready"),
            (_,error)=>console.log('tabel error',error)
        )
    })
}
export const insertNote=(tittle: string,encryptedContent: string, callback?:()=>void)=>{
    db.transaction(tx=>{
        tx.executeSql(
            'INSERT INTO notes (title, content) VALUES (?, ?);',
            [tittle,encryptedContent],
            () => {
                    console.log('Note inserted');
                    if (callback) callback();
                },
            (_, error) => console.log('Insert error:', error.message)

        )
    })
}  

export const getAllNotes = (callback: (notes: any[]) => void) => {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM notes;', [], (_, results) => {
      const rows = results.rows;
      let notes: any[] = [];
      for (let i = 0; i < rows.length; i++) {
        notes.push(rows.item(i));
      }
      callback(notes);
    });
  });
};

export const deleteNote = (id: number, callback?: () => void) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM notes WHERE id = ?;',
      [id],
      () => {
        console.log('Note deleted');
        if (callback) callback();
      },
      (_, error) => console.log('Delete error:', error.message)
    );
  });
};
