let products = JSON.parse(localStorage.getItem("MobileProducts")) || [];
let editIndex = null
        function showProducts() {
            let cards = document.getElementById("cards");
            cards.innerHTML = "";

            products.forEach((p, index) => {
                cards.innerHTML += `
                    <div class="card">
                        <img src="${p.photo}">
                        <h3>${p.name}</h3>
                        <p><strong>Price:</strong> ${p.price} EGP</p>
                        <p>${p.des}</p>
                        <button class="deleteBtn" onclick="deleteProduct(${index})">Delete</button>
                        <button class="editBtn" onclick="editProduct(${index})">Edit</button>
                    </div>
                `;
            });
        }

        function deleteProduct(index) {
            products.splice(index, 1);
            localStorage.setItem("MobileProducts", JSON.stringify(products));
            showProducts();
        }

        document.getElementById("Addbtn").onclick = function () {
            let name = document.getElementById("name").value;
            let price = document.getElementById("price").value;
            let des = document.getElementById("des").value;
            let photoFile = document.getElementById("photo").files[0];

            if (!name || !price || !des || !photoFile) {
                alert("Please enter your data!")
                return;
            }

            let reader = new FileReader()
            reader.onload = function () {
                let newProduct = {
                    name,
                    price,
                    des,
                    photo: reader.result
                };

                products.push(newProduct);
                localStorage.setItem("MobileProducts", JSON.stringify(products));
                showProducts()
                clearForm()

                document.getElementById("Product-form").reset();
            };

            reader.readAsDataURL(photoFile);
        };
         
        function editProduct(index){
            editIndex = index

            let Product = products[index]

            let name = document.getElementById("name").value = Product.name 
            let price = document.getElementById("price").value = Product.price
            let des = document.getElementById("des").value = Product.des
            document.getElementById("Addbtn").style.display = "none";
            document.getElementById("Updatebtn").style.display = "inline-block";
            
        }

        function updateProduct(){
             let name = document.getElementById("name").value;
            let price = document.getElementById("price").value;
            let des = document.getElementById("des").value;
            let photoFile = document.getElementById("photo").files[0];

          if (!name || !price || !des ) {
                alert("Please enter your data!");
                return;
            }   
          if(photoFile) {
            let reader = new FileReader()
            reader.onload = function(e) {
                products[editIndex].photo = e.target.result
                products[editIndex].name=name
                products[editIndex].price=price
                products[editIndex].des=des
                finishupdate()
            }
            reader.readAsDataURL(photoFile)
          }
          else{
            products[editIndex].name=name
            products[editIndex].price=price
            products[editIndex].des=des
            finishupdate()
             
          }
           localStorage.setItem("MobileProducts", JSON.stringify(products));
    }

    function finishupdate(){
        showProducts()
        clearForm()
        document.getElementById("Updatebtn").style.display = "none"
        document.getElementById("Addbtn").style.display = "inline-block"


    }

    function clearForm(){
         document.getElementById("name").value =""
         document.getElementById("price").value =""
         document.getElementById("des").value =""
         document.getElementById("photo").value =""

    }

    document.getElementById("Updatebtn").onclick = updateProduct
    
    showProducts()

        