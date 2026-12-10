

$(document).ready(function(){
    
    console.log("started Jquery")
    function renderTemplate(employees){
        $("#tbody").empty()
        if(employees.length===0){
            $("#status").text("No matching employee found")
            $("#status").show()
            return
        }else{
            $("#status").hide()
            employees.forEach(emp => {
                    let id=emp.id;
                    let name=emp.name;
                    let department=emp.department;
                    let salary=emp.salary;
                    $("#tbody").append("<tr> <td>"+id+"</td> <td>"+name+"</td><td>"+department+"</td><td>"+salary+"</td> </tr>")
                    
                });
        }
        
    }


    // $.ajax({
    //     url:"employees.json",
    //     method:"GET",
    //     success: function(employees){
    //         console.log("employee "+ employees.length)
    //         $("#totalEmp").text(employees.length)
    //         renderTemplate(employees)
            
    //     }
    // })
    // $.ajax({
    //     url:"departments.json",
    //     method:"GET",
    //     success: function(department){
    //         console.log("employee "+ department.length)
    //         $("#totalDpt").text(department.length)
    //     }   
    // })

    let empReq=$.ajax({
        url:"employees.json",
        method:"GET"
    })
    let deptReq=$.ajax({
        url:"departments.json",
        method:"GET"
    })
    $.when(empReq,deptReq).done(function(empRes,deptRes){
        let employees=empRes[0];
        let departments = deptRes[0];
        $("#totalEmp").text(employees.length);
        $("#totalDpt").text(departments.length);
        renderTemplate(employees)

    })
    .fail(function(){
        $("#status").text("Error Failed to load").show();
    })


$("#search-emp").keyup(function () {
    let searchText = $(this).val().trim().toLowerCase();
    $.ajax({
        url: "employees.json",
        method: "GET",
        success: function (employees) {
            let filtered = employees.filter(emp =>
                emp.name.toLowerCase().includes(searchText) ||
                emp.department.toLowerCase().includes(searchText)
            );
            renderTemplate(filtered);
        }
    });
});

   $("#department").change(function(){
        console.log($(this).val())
        let dept=$(this).val();
        $.ajax({
            url:"employees.json",
            method: "GET",
            beforeSend: function(){
                $("#status").hide();
                $("#loading").text("Loading Employyes").show();

            },
            success: function(employees){
                if(dept==="All"){
                    renderTemplate(employees);
                }else{
                    let filtered =employees.filter(emp=>
                        emp.department===dept);
                        renderTemplate(filtered);

                    
                }
            },
            error: function(){
                $("#status").text("Failed to load employees.").show();
             },
            complete: function(){
                $("#loading").hide();
            }
        });
   });

})

