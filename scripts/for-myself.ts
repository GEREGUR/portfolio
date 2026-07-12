class Hero {
  private type: string;

  constructor() {
    this.type = "front";
  }

  getCurrentType() {
    return this.type.trim().toLowerCase();
  }
}

const Egor = new Hero();
const NewThisObject = { type: "backend" };

const getObjectType = (obj: Record<string, string>) => Egor.getCurrentType();

console.log(Egor.getCurrentType.call(NewThisObject));
console.log(Egor.getCurrentType.apply(NewThisObject));
console.log(Egor.getCurrentType.bind(NewThisObject)());
