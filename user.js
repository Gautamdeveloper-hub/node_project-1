const fs = require("fs");
const sumRequestHandler= require("./sum")
const requestHandler = (req, res) => {
  console.log(req.url, req.method);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
<html>
<head><title>gautam Page</title>
</head>
<body>
  <h2> welcome to Calculator </h2>
  <a href="/calculator">Go to Calculator</a>
 </body>
</html>
    `);

    return res.end();

  } 
 else if (req.url === "/calculator") {
res.setHeader("Content-Type", "text/html");
res.write(`
<html>
   <head><title>gautam Page</title>
     </head>
       <body>
       <h2>here is your calculator </h2>
      <form action="/calculate-result" method="POST">
      <input type:"text"  Placeholder="first num"   name:"first"/>
      <input type:"text"  Placeholder="second num"  name:"second"/>
      <button>Submit</button>
      </form>
     </body>
     </html> `);
    return res.end();
  }
  else if(req.url==="/calculate-result" &&
   res.method==='POST'){
    return sumRequestHandler(req,res);
  } 

  res.setHeader("Content-Type", "text/html");
  res.write(`
   <html>
   <head><title>gautam Page</title>
    </head>
    <body>
    <h3>404 page is not found </h3>
   <a href="/">Go to Home</a>
  </body>
</html>`);

  return res.end();
};

module.exports = requestHandler;
