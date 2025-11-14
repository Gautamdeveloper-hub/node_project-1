const sumRequestHandler=(req,res)=>{
  console.log("In sum requets handler", req.url);
  req.on("data",chunk =>{
    body.push(chunk)
});
req.on("end",()=>{
  const bodyStr =Buffer.concat(body).toString();
  const params=new URLSearchParams(bodyStr);
  const bodyobj=object.fromEntries(params);
  const result = Number(bodyobj.first)+ Number(bodyobj.second)
  console.log(result);
   res.setHeader("Content-Type", "text/html");
  res.write(`
   <html>
   <head><title>gautam Page</title>
    </head>
    <body>
    <h3> the sum is ${result} </h3>

  </body>
</html>`
);

  return res.end();
  

})


}
module.exports= sumRequestHandler;