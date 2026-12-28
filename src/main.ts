interface Reserva {
  tipoHabitacion: "standard" | "suite";
  pax: number;
  noches: number;
  desayuno: boolean;
}

//Caso 1

class ReservasParticular {
  reservas: Reserva[];

  constructor(reservas: Reserva[]) {
    this.reservas = reservas;
  }

  calculaPrecioHabitacion(tipoHabitacion: "standard" | "suite"): number {
    if (tipoHabitacion === "standard") {
      return 100;
    } else {
      return 150;
    }
  } 

  get subtotal(): number {
    let total = 0;
    for (const reserva of this.reservas) {
      const precioNoche =
        this.calculaPrecioHabitacion(reserva.tipoHabitacion) + (reserva.pax - 1) * 40;
      total = total + precioNoche * reserva.noches;
    }
    return total;
  }

  get total(): number {
    return this.subtotal * 1.21;
  }
}

const reservas: Reserva[] = [
  {
    tipoHabitacion: "standard",
    desayuno: false,
    pax: 1,
    noches: 3,
  },
  {
    tipoHabitacion: "standard",
    desayuno: false,
    pax: 1,
    noches: 4,
  },
  {
    tipoHabitacion: "suite",
    desayuno: true,
    pax: 2,
    noches: 1,
  },
];

const particular = new ReservasParticular(reservas);

console.log("Subtotal:", particular.subtotal);
console.log("Total:", particular.total.toFixed(2));


//Caso 2

class ReservasTourOperador extends ReservasParticular {
  descuento: number = 15;
  
  calculaPrecioHabitacion() :number{
    return 100;
  }
  
  get subtotal(): number {
    return super.subtotal - (super.subtotal * this.descuento) / 100;
  }
}

const tourOperador = new ReservasTourOperador(reservas);

console.log("Subtotal tour operador:", tourOperador.subtotal);
console.log("Total tour operador:", tourOperador.total.toFixed(2));


//Desafio

interface Precios {
  standard: number;
  suite: number;
}

class ReservasBase {
  reservas: Reserva[];
  precios: Precios;

  constructor(reservas: Reserva[], precios: Precios) {
    this.reservas = reservas;
    this.precios = precios;
  }

  calculaPrecioHabitacion(tipoHabitacion: "standard" | "suite"): number {
    if (tipoHabitacion === "standard") {
      return this.precios.standard;
    } else {
      return this.precios.suite;
    }
  }

  get subtotal(): number {
    let total = 0;
    for (const reserva of this.reservas) {
      let precioNoche =
        this.calculaPrecioHabitacion(reserva.tipoHabitacion) + (reserva.pax - 1) * 40;
      if (reserva.desayuno) {
        precioNoche += 15 * reserva.pax;
      }
      
      total = total + precioNoche * reserva.noches;
    }
    return total;
  }

  get total(): number {
    return this.subtotal * 1.21;
  }
}

class ReservasParticularDesafio extends ReservasBase {
  constructor(reservas: Reserva[]) {
    super(reservas, { standard: 100, suite: 150 });
  }
}


const particularDesafio = new ReservasParticularDesafio(reservas);

console.log("Subtotal particular (desafío):", particularDesafio.subtotal);
console.log("Total particular (desafío):", particularDesafio.total.toFixed(2));


class ReservasTourOperadorDesafio extends ReservasBase {
  descuento: number = 15;

  constructor(reservas: Reserva[]) {
    super(reservas, { standard: 100, suite: 100 });
  }

  get subtotal(): number {
    return super.subtotal - (super.subtotal * this.descuento) / 100;
  }
}

const tourOperadorDesafio = new ReservasTourOperadorDesafio(reservas);

console.log("Subtotal tour operador (desafío):", tourOperadorDesafio.subtotal);
console.log("Total tour operador (desafío):", tourOperadorDesafio.total.toFixed(2));