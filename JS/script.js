const show=()=>{ 
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const phone=document.getElementById("no").value;
    let gender="";
    const genders=document.getElementsByName("Gender");
    for (let i=0;i<genders.length;i++){
        if (genders[i].checked){
            gender=genders[i].value;
            break;
        }
    }

    let qualification=[];
    const qualify=document.getElementsByClassName("Qualification");
    for (let i=0;i<qualify.length;i++){
        if (qualify[i].checked){
            qualification.push(qualify[i].value);
        }
    }
const DOB=document.getElementById("date").value;
    let Image=document.getElementById("im").files[0];
    let imgname=Image ? Image.name : "No imagge selected";
    document.getElementById("result").innerHTML=
    `
    <h2>Details</h2>
    <p><b>Name:</b>${name}</p>
    <p><b>Email:</b>${email}</p>
    <p><b>Password:</b>${password}</p>
    <p><b>Phone:</b>${phone}</p>
    <p><b>Gender:</b>${gender}</p>
    <p><b>Qualification:</b>${qualification.join(", ")}</p>
    <p><b>D.O.B:</b>${DOB}</p>
    <p><b>Image:</b>${imgname}</p>
    `;
};