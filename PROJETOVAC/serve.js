function entrar(){

    // esconder tela login
    document.getElementById("loginTela").style.display = "none";
    
    // mostrar aplicativo
    document.getElementById("app").style.display = "block";
    
    // abrir página inicial
    abrirAba("inicio");
    
    // iniciar mapa
    setTimeout(criarMapa,200);
    
    }
    
    function abrirAba(id){
    
    let abas = document.querySelectorAll(".aba");
    
    abas.forEach(function(aba){
    aba.style.display = "none";
    });
    
    document.getElementById(id).style.display = "block";
    
    }
    
    function criarMapa(){
    
    if(typeof L !== "undefined"){
    
    let mapa = L.map('mapa').setView([-23.5505,-46.6333],12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19
    }).addTo(mapa);
    
    }
    
    }