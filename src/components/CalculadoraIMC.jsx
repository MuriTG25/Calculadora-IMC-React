export function CalculadoraIMC(peso,altura){
    const p = parseFloat(peso);
    const a = parseFloat(altura);
    if (!p || !a) {
      alert("Preencha os campos corretamente");
      return null;
    }
    return p/(a*a);
}