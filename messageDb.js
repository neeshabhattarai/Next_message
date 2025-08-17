import sql from"better-sqlite3";
import {cache} from "react"
import { unstable_cache as NextCache } from "next/cache";
import next from "next";
const db=sql("message.db");
function initDb(){
    db.prepare(" CREATE TABLE IF NOT EXISTS message(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, content TEXT NOT NULL)").run();
}
initDb();
export function insertMessage(info){
    // console.log(info);
    db.prepare("INSERT INTO message VALUES(null,@title,@content)").run(info);
}
export const getData=NextCache(cache(function getData(){
    return db.prepare(" SELECT * FROM message").all();
}),['messages'],{
    tags:['photo']
    
})
export function getCount(){
    return db.prepare(" SELECT COUNT(*) AS count FROM message").get();
}
export function getDataById(id){
    return db.prepare(" SELECT * FROM message where id=@id").get({id});

}