let Studentname="Muhammad Muneeb";
let ID = "24BSSW062";
let department="Bs software";

let salary=[];
let highestpaid=0;
$(document).ready(function(){
    console.log("Jqeury started")
    

    $("#load-employee").on('click',function(){ 
        $("#employee-status").text("loading...")
        $("#employee-tbody").empty()
        $.ajax({ 
            url: "employees.json",
            dataType: "json",
            success:function(data){
                if(!Array.isArray(data) || data.length === 0){
                    $("#employee-status").text("No employee records found.");
                    return;
                }
                $("#employee-status").text(data.length)
                $.each(data, function (index, emp) {
                    const row =
                        "<tr>" +
                        "<td>" + emp.id + "</td>" +
                        "<td>" + emp.name + "</td>" +
                        "<td>" + emp.department + "</td>" +
                        "<td>$" + Number(emp.salary).toFixed(2) + "</td>" +
                        "</tr>";
                    $("#employee-tbody").append(row);
                });
                const topEmployee = findHighestPaidEmployee(data);
                if (topEmployee && $("#highest-paid").length) {
                    $("#highest-paid").text(
                        "Highest Paid: " +
                            topEmployee.name +
                            " (" +
                            topEmployee.department +
                            ") — $" +
                            Number(topEmployee.salary).toFixed(2)
                    );
                }
         }, error: function () { 
            $("#employee-status").text(
                    "Error loading employees.json. Run the page via Live Server so AJAX requests are allowed."
                );
          } })
     })
    
    
    let cartTotal = 0;

    $(".addcart").on('click',function(){
        const $card = $(this).closest(".card");
        let title = $card.find(".title").text();
        let price = $card.find(".price").text()
        price=strip$(price)
        cartTotal=price+cartTotal;
        console.log("total = "+cartTotal)
        $("#items").append(title+", ")
        $("#total").text("Total: $"+cartTotal.toFixed(2))
    })

    $("#clear-cart").on("click",function(){
        $("#items").empty()
        $("#items").text("Items: ")
        cartTotal=0;
        $("#total").text("Total: $0.00");
        
    })

    $("#change-heading").on('click',function(){
        $("#name").text("Welcome, Tabish")
    })
    $("#change-style").on('click',function(){
        $("h2").css({
            'background-color':"#2c3e50",
            'color':'red'
        });
        $("#ID").css({
            'font-size':"44px",
            'color':'white',
            'font-weight':'bolder'
        });
        $("#department").css({
            'font-size':"44px",
            'color':'green'

        })
        $("#name").css({
            'font-size':"44px",
            'color':'white',
            'font-weight':'bolder'
        })
        $("#department").html(
            "<strong>Department:</strong> " + department + " <span style='color:#01D776;'>• Verified</span>"
        );
        
    })

    $("#toggleInfo").on('click',function(){
        $(".info").toggle();
    })

    $("#name").text("Welcome, "+Studentname)
    $("#ID").text("Student ID: "+ID)
    $("#department").text("Department: "+department)

})

function strip$(a){
    return parseFloat(a.replace("$", "").trim());
}
function findHighestPaidEmployee(employees){
    if(employees.length===0){
        return null;
    }
    let highest=employees[0];
    for(let emp of employees){
        if(Number(emp.salary)>Number(highest.salary)){
            highest=emp;
        }
    }
    return highest;
}
