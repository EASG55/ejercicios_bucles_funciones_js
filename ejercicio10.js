const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
}

function getCapital(country) {
  if (capitals[country]) {
    return `La capital de ${country} es ${capitals[country]}`
  } else {
    return `No se encuentra la capital de ${country} en la lista.`
  }
}

console.log(getCapital('Spain'))
console.log(getCapital('Brazil'))
