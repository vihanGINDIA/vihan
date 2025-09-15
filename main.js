
 
 
 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
    import { getDatabase , set,get,ref} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDWNvMJjUs1bvan8N_V3GeykFLjRpodILM",
    authDomain: "data-c406f.firebaseapp.com",
    projectId: "data-c406f",
    storageBucket: "data-c406f.firebasestorage.app",
    messagingSenderId: "53451325179",
    appId: "1:53451325179:web:12084114e8f2392ec07a5e"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const db = getDatabase(app)

document.getElementById("enter").addEventListener("click",()=>
{
  const Name = document.getElementById("username").value
  const UserId = document.getElementById("id").value
  const Email = document.getElementById("email").value
  const Color = document.getElementById("colord").value
  const Password = document.getElementById("password").value;
  set(ref(db,"user/"+UserId),{
    username:UserId,
      name: Name,
      email: Email,
      color: Color,
      password:Password,

    })
 
  var node1 = document.createElement("div")
  var node21 = document.createElement("h2")
    var node22 = document.createElement("h2")
      var node23 = document.createElement("h2")
        var node24 = document.createElement("h2")
          var node25 = document.createElement("h2")
  var node3 = document.createElement("div")
  var node4 = document.createElement("div")
  var textnodeusername = document.createTextNode("User Name - "+document.getElementById("id").value)
    var textnodename = document.createTextNode("Display Name - "+document.getElementById("username").value)
    var textnodepassword = document.createTextNode("Password - "+document.getElementById("password").value)
    var textnodecolor = document.createTextNode("Color - "+document.getElementById("colord").value)
    var textnodeemail = document.createTextNode("Email - "+document.getElementById("email").value)
    node1.style = ` background-color: white;
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        border: 0.1vw black solid;
  
        `
node21.style = "color:black; font-family:monospace;"
node22.style = "color:black; font-family:monospace;"
node23.style = "color:black; font-family:monospace;"
node24.style = "color:black; font-family:monospace;"
node25.style = "color:black; font-family:monospace;"
node3.style = `  width: 15vw;
        height: 15vw;
        background-color:`+document.getElementById("colord").value+` ;
        border-radius: 1vw;
        margin-left: 1vw;
        margin-right: 2vw;`
        node4.style = ` display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 2vw;
        width: 100%;
     
        ;`
        node21.appendChild(textnodeusername)
         node22.appendChild(textnodename)
          node23.appendChild(textnodeemail)
          node24.appendChild(textnodecolor)
          node25.appendChild(textnodepassword)

        node4.appendChild(node21)
         node4.appendChild(node22)
          node4.appendChild(node23)
           node4.appendChild(node24)
            node4.appendChild(node25)
                 node1.appendChild(node3)
            node1.appendChild(node4)
   
            document.querySelector("main").appendChild(node1);

})


  function readData()
  {
    const userRef = ref(db,"user/")
    get(userRef).then((snapshot)=>{
      snapshot.forEach(element => {
         var node1 = document.createElement("div")
  var node21 = document.createElement("h2")
    var node22 = document.createElement("h2")
      var node23 = document.createElement("h2")
        var node24 = document.createElement("h2")
          var node25 = document.createElement("h2")
  var node3 = document.createElement("div")
  var node4 = document.createElement("div")
  var textnodeusername = document.createTextNode("User Name - "+element.val().username)
    var textnodename = document.createTextNode("Display Name - "+element.val().name)
    var textnodepassword = document.createTextNode("Password - "+element.val().password)
    var textnodecolor = document.createTextNode("Color - "+element.val().color)
    var textnodeemail = document.createTextNode("Email - "+element.val().email)
    node1.style = ` background-color: white;
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        border: 0.1vw black solid;
  
        `
node21.style = "color:black; font-family:monospace;"
node22.style = "color:black; font-family:monospace;"
node23.style = "color:black; font-family:monospace;"
node24.style = "color:black; font-family:monospace;"
node25.style = "color:black; font-family:monospace;"
node3.style = `  width: 15vw;
        height: 15vw;
        background-color:`+element.val().color+` ;
        border-radius: 1vw;
        margin-left: 1vw;
        margin-right: 2vw;`
        node4.style = ` display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 2vw;
        width: 100%;
     
        ;`
        node21.appendChild(textnodeusername)
         node22.appendChild(textnodename)
          node23.appendChild(textnodeemail)
          node24.appendChild(textnodecolor)
          node25.appendChild(textnodepassword)

        node4.appendChild(node21)
         node4.appendChild(node22)
          node4.appendChild(node23)
           node4.appendChild(node24)
            node4.appendChild(node25)
                 node1.appendChild(node3)
            node1.appendChild(node4)
   
            document.querySelector("main").appendChild(node1);

      });
    

    })
  }
  readData()