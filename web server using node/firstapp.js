const http = require('http')
const { readFileSync } = require('fs')
const path = require('path')

// const dirname = 'D:\\my work 2\\Node JS codecamp\\ExpressJs\\First Lecture\\first project'


//get all files

const home = readFileSync(path.join(__dirname, 'index.html'));
const contact = readFileSync(path.join(__dirname, 'contact.html'));
const about = readFileSync(path.join(__dirname, 'about.html'));

const homestyle = readFileSync(path.join(__dirname, 'homepage.css'));
const contactstyle = readFileSync(path.join(__dirname, 'contactpage.css'));
const aboutstyle = readFileSync(path.join(__dirname, 'aboutpage.css'));
const navbarstyle = readFileSync(path.join(__dirname, 'navbarpage.css'));

const port = 3009

http.createServer((req, res) => {
    const url = req.url
    if (url == '/' || url == '/home') {
        res.writeHead(200, { 'content-type': 'text/html' })
        res.write(home)
        // res.writeHead(200,{'content-type':'text/css'})

        // res.write(homestyle)
       return res.end('home page loaded')
    }else if (url == '/homepage.css') {
        res.writeHead(200, { 'content-type': 'text/css' })
       return res.end(homestyle)
    } 
    else if (url == '/about') {
        res.writeHead(200, { 'content-type': 'text/html' })
        res.write(about)
       return res.end('about page loaded')
    }else if (url === '/aboutpage.css') {
        res.writeHead(200, { 'content-type': 'text/css' })
      return res.end(aboutstyle)
    } 
    else if (url == '/contact') {
        res.writeHead(200, { 'content-type': 'text/html' })
        res.write(contact)
       return res.end('contact page loaded')
    }else if (url === '/contactpage.css') {
        res.writeHead(200, { 'content-type': 'text/css' })
        return res.end(contactstyle)
    }
    res.end('hello world')
}).listen(port, () => {
    console.log(`port is running on port number 3009`)
})