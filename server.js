const http =require('http');
const os=require('os')
const path=require('path')
const fs=require('fs')

const server=http.createServer((req,res)=>{
    res.end('This is my first server');
})


console.log(os.freemem());
console.log(os.totalmem());
console.log(os.homedir());
console.log(os.hostname());


console.log(__dirname);
 fs.writeFileSync('message.txt','This is my first file created by nodejs');
const filedata=fs.readFileSync('message.txt','utf-8');
console.log(filedata);


const filepath=path.join(__dirname,'fileManager');
console.log(filepath ,'file path');
fs.mkdirSync(filepath,{recursive:true});

const file = path.join(filepath, 'test.txt');
fs.writeFileSync(file, 'Hello World');
console.log('File created');
 

















server.listen(5003,()=>{
    console.log('Server is running on port 5003');
})