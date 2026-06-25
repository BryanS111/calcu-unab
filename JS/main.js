const txtLab1 = document.getElementById("lab1")
const txtLab2 = document.getElementById("lab2")
const txtLab3 = document.getElementById("lab3")

const txtPar1 = document.getElementById("par1")
const txtPar2 = document.getElementById("par2")
const txtPar3 = document.getElementById("par3")

const btnCalcular = document.getElementById("calcular")
const btnLimpiar = document.getElementById("limpiar")

const pPromedio = document.getElementById("promedio")
const h3Retribucion = document.getElementById("retribucion")

// enlazamos el boton "Calcular prmedio" al evento clic y a la funcion de calcular promedio
btnCalcular.addEventListener('click',calcularPromedio)

// enlazamos el boton de limpieza de campos a la funcion con su evento clic
btnLimpiar.addEventListener("click", limpiarCampos)


/*  Funcion programada para calcular promedio tomando en cuenta:
    - Laboratorios 40% cada periodo.
    - Parciales 60% de cada periodo.
*/
function calcularPromedio (){
    // manejamos los valores en variables constantes
    const lab1 = Number(txtLab1.value)
    const lab2 = Number(txtLab2.value)
    const lab3 = Number(txtLab3.value)

    const par1 = Number(txtPar1.value)
    const par2 = Number(txtPar2.value)
    const par3 = Number(txtPar3.value)

    //validamos que cada una de las notas ingresadas se encuentren en el rango de 0 - 10
    if (lab1 >=0 && lab1 <=10 && lab2 >=0 && lab2 <=10 && lab3 >=0 && lab3 <=10 &&
        par1 >=0 && par1 <=10 && par2 >=0 && par2 <=10 && par3 >=0 && par3 <=10)
        {
            // Calculamos promedios por periodos y luego hacemos un promedio general
            let p1; let p2; let p3;
            p1 = (lab1*0.4)+(par1*0.6);
            p2 = (lab2*0.4)+(par2*0.6);
            p3 = (lab3*0.4)+(par3*0.6);

            let prom = (p1+p2+p3)/3;
            pPromedio.innerText = "Promedio final: " + prom.toFixed(2);

            // definimos mensaje final dependiendo su promedio y haciendo cambios de colores en el texto
            if (prom >= 10 ){
                h3Retribucion.style.color = "rgb(0, 174, 26)" 
                h3Retribucion.innerText = "FELICIDADES, TE MERECES ESE 10!!!";
            }
            else if(prom >= 8){
                h3Retribucion.style.color = "rgb(3, 0, 154)" 
                h3Retribucion.innerText = "FELICIDADES haz pasado el ciclo academico con una excelente calificacion";
            }
            else if (prom > 6){
                h3Retribucion.style.color = "rgb(3, 0, 154)" 
                h3Retribucion.innerText = "Haz pasado el ciclo academico.";
            }
            else{
                h3Retribucion.style.color = "rgb(200, 3, 0)" 
                h3Retribucion.innerText = "No has pasado el ciclo academico.";
                
            }
        
        }
        else
        {
            pPromedio.innerText = "Las notas ingresadas deben estar en un rango numerico del 0 al 10"
            h3Retribucion.innerText = ""
        }
}

//Funcion con finalidad de limpiar campos
function limpiarCampos (){
    txtLab1.value = ""
    txtLab2.value = ""
    txtLab3.value = ""
    txtPar1.value = ""
    txtPar2.value = ""
    txtPar3.value = ""
    h3Retribucion.innerText = ""
    pPromedio.innerText = "Promedio:"
}