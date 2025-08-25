
    const d = new Date();
    const hr = d.getHours();
    const name = localStorage.Name || "User"; 
    if (hr >= 4 && hr < 11) {
        document.getElementById("greet").innerHTML += " Morning " + name;
    } else if (hr >= 11 && hr < 16) {
        document.getElementById("greet").innerHTML += " Afternoon " + name;
    } else if (hr >= 16 && hr < 20) {
        document.getElementById("greet").innerHTML += " Evening " + name;
    } else {
        document.getElementById("greet").innerHTML = " Welcome " + name;
    }
    
    function show(id) {
        const product = products.find(product => product.id === Number(id));
        if (product) {
            localStorage.setItem("id",product.id)
            localStorage.setItem("name", product.name);
            localStorage.setItem("image", product.image);
            localStorage.setItem("total", product.price);
            localStorage.setItem("features", product.features);
            localStorage.setItem("specs", product.specs);
        } else {
            console.log("Product not found");
        }
       
    }

    var num=0;
    var a=new Array;
    var i=0
    function cartAdd(id){ 
        a[i]=id
        console.log(a);
        num++; 
        document.getElementById("count").innerHTML=num;
        const product = products.find(product => product.id === Number(id));
            if (product){
                localStorage.setItem(`cartItemName${i}`, product.name);
                localStorage.setItem(`cartItemImage${i}`, product.image);
                localStorage.setItem(`cartItemPrice${i}`, product.price);
            } else {
                console.log("Product not found");
            }
            i++;  
            localStorage.setItem("arraylength",a.length);     
            localStorage.setItem('myArray', JSON.stringify(a));  
            var arm=localStorage.getItem("myarray")
            console.log(arm)
    }

    function buy(){
       window.open("order.html","mywindow","height=600,width=600,left=500,top=100")
    }

    function save(){
        alert("Details saved SucessFully !");
        window.close()
        window.open("invoice.html","inovice","width=450,height=450,top=100,left=500")
    }

    function searchProducts() {

        let searchInput = document.getElementById('search').value.toLowerCase();
        let productCards = document.getElementsByClassName('card-group');
            for (let i = 0; i < productCards.length; i++) {

            let productName = productCards[i].getElementsByClassName('name')[0].getElementsByTagName('h4')[0].innerText.toLowerCase();
            

            if (productName.includes(searchInput)) {
                productCards[i].style.display = '';  
            } else { 
                productCards[i].style.display = 'none';  
            }
        }
    }
    
      
    