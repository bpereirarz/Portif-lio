
document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click", function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });
    });
});



const elementos = document.querySelectorAll(
    "section, .card, .projeto, .skills-grid div"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach(el => {

    el.classList.add("hidden");
    observer.observe(el);

});




document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 10;
        const rotateX = (0.5 - y / rect.height) * 10;

        card.style.transform =
            `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(600px) rotateX(0) rotateY(0) scale(1)";

    });

});




function animarNumero(elemento, final) {

    let atual = 0;

    const incremento = final / 40;

    const timer = setInterval(() => {

        atual += incremento;

        if (atual >= final) {

            atual = final;

            clearInterval(timer);

        }

        if (final === 100) {

            elemento.innerHTML = Math.floor(atual) + "%";

        } else {

            elemento.innerHTML = Math.floor(atual) + "+";

        }

    }, 35);

}

const numeros = document.querySelectorAll(".card h3");

const contador = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const valor = parseInt(entry.target.innerText);

            animarNumero(entry.target, valor);

            contador.unobserve(entry.target);

        }

    });

});

numeros.forEach(numero => contador.observe(numero));




const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const botao = form.querySelector("button");

    botao.innerHTML = "Mensagem enviada ✓";

    botao.style.background = "#2ecc71";

    setTimeout(()=>{

        botao.innerHTML = "Enviar";
        botao.style.background = "";

        form.reset();

    },2500);

});




const foto = document.querySelector(".home-image img");

let pos = 0;
let sentido = 1;

setInterval(()=>{

    pos += 0.3 * sentido;

    if(pos >= 10 || pos <= -10){

        sentido *= -1;

    }

    foto.style.transform = `translateY(${pos}px)`;

},25);




document.querySelectorAll(".projeto").forEach(projeto=>{

    projeto.addEventListener("mouseenter",()=>{

        projeto.style.transform = "translateY(-8px)";
        projeto.style.transition = ".35s";

    });

    projeto.addEventListener("mouseleave",()=>{

        projeto.style.transform = "translateY(0)";

    });

});

emailjs.send(
    "SERVICE_ID",
    "TEMPLATE_ID",
    {
        nome: nome,
        email: email,
        mensagem: mensagem
    }
)

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    const nome = form.nome.value.trim();

    if(nome.length < 3){

        alert("Digite um nome válido.");

        e.preventDefault();

    }

});

document.getElementById("sucesso").innerHTML =
"Mensagem enviada com sucesso!";

const botao = document.querySelector("button");

botao.innerHTML="Enviando...";

botao.disabled=true;

botao.innerHTML="Enviar";
botao.disabled=false;

emailjs.init("IzXuLuv9KoKfoEh2w");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();
emailjs.send("service_iouh8hh","template_o6eyo1x");
    
    )

    .then(() => {

        document.getElementById("sucesso").innerHTML =
        "Mensagem enviada com sucesso!";

        form.reset();

    })

    .catch((erro) => {

        document.getElementById("sucesso").innerHTML =
        "Erro ao enviar.";

        console.log(erro);

    });

});