
const fs = require("fs");
 const requestHandler=((req, res) => {
  console.log(req.url, req.method);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete coding</title></head>");
    res.write("<body><h1>Enter your details:</h1>");
    res.write('<form action="/submit-detalis" method="POST">');
    res.write('<input type="text" name="username" placeholder="Enter your name"><br>');
    res.write('<label for="male">Male:</label>');
    res.write('<input type="radio" id="male" name="gender" value="male">');
    res.write('<label for="female">Female:</label>');
    res.write('<input type="radio" id="female" name="gender" value="female"><br>');
    res.write('<input type="submit" value="Submit">');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } 
  
  else if (req.url.toLowerCase() === "/submit-detalis" && req.method === "POST") {
    const body = [];
    
    req.on('data', chunk => {
      body.push(chunk);
    });
    
    req.on('end', () => {
      const fullBody = Buffer.concat(body).toString();
      console.log("Received:", fullBody);
      const params = new URLSearchParams(fullBody);
      const bodyobject={}
      for (const [key, val] of params.entries()){
        bodyobject[key]=val;
      }
        console.log(bodyobject);
        
      ;  // Example: username=John&gender=male
        const jsonString=JSON.stringify(bodyobject)
        console.log(jsonString)

        
        fs.writeFileSync("user.txt",jsonString );
        
        res.statusCode = 302;
        res.setHeader("Location", "/");
        res.end();
        
        
      });
      } 
      else {
        res.statusCode = 404;
        res.end("Not Found");
      }
    });

    module.exports=requestHandler;  //  export 
  
 

