window.onscroll = () =>{
    if (window.scrollY > 60) {
        document.querySelector('#scroll-top').classList.add('active');
    } else {
        document.querySelector('#scroll-top').classList.remove('active');
    }
}

function loader(){
    document.querySelector('.loader-container').classList.add('fade-out');
}

function fadeOut(){
    setInterval(loader, 3000);
}

window.onload = fadeOut;  
const form = document.getElementById("orderForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();   // stop form from reloading page

    alert("✔ Order Successfully!");

    form.reset();     // clear form after submit
});

const openBtn = document.getElementById("openSignIn");
const modal = document.getElementById("signinModal");
const closeBtn = document.getElementById("closeModal");

// open popup
openBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

// close popup
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// click outside = close
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});




// document.getElementById("orderForm").addEventListener("submit", function(e) {
//     e.preventDefault();

//     const data = {
//         name: document.querySelector('input[name="name"]').value,
//         email: document.querySelector('input[name="email"]').value,
//         phone: document.querySelector('input[name="phone"]').value,
//         food: document.querySelector('input[name="food"]').value,
//         address: document.querySelector('textarea[name="address"]').value
//     };

//     fetch("https://script.google.com/macros/s/AKfycbwdeCXtl3MCM8L_FaxQnvbkdmYUIWpyqHvupgGYVslmQ68dgBGzSttWdyR3FsbVDfls3Q/exec", { 
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify(data)
//     })
//     .then(res => res.json())
//     .then(output => {
//         alert("Order Submitted Successfully!");
//         document.getElementById("orderForm").reset();
//     })
//     .catch(error => alert("Error: " + error));
// });
