const express=require("express");
const cors=require("cors");
const nodemailer=require("nodemailer");
const PORT=process.env.PORT || 9000;

const app=express();
app.use(cors());
app.use(express.json());

app.post("/sendmail",(req,res)=>{
	const transporter=nodemailer.createTransport({
		service:"gmail",
		auth:{
		user:"aparnawarrier.suresh@gmail.com",
		pass:"tece seqy tbkc jrhv"
		}
	});

	let name=req.body.name;
	let phone=req.body.phone;
	let doubt=req.body.doubt;

	console.log(name+" "+phone+" "+doubt);
	
	let mailOptions={
	from:"aparnawarrier.suresh@gmail.com",
	to:"aparnawarrier.suresh@gmail.com",
	subject:"Doubt from "+name,
	text:"Name= "+"\n"+name+"\nPhone= "+phone+"\nDoubt= "+doubt
	};

	transporter.sendMail(mailOptions)
	.then(response=>{
		res.send("we will get back to you");
	})
	.catch(error=>{
		console.log("mail issue "+error);
		res.status(600).send("Some issue Try Later");
	});
});

app.listen(PORT,()=>{
	console.log("ready to serve @9000 ");
});

	