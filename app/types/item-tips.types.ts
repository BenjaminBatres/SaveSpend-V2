interface IItems {
  label: string;
  value: string;
}

type TItems = {
    items: IItems[] | undefined;
} 

export default TItems