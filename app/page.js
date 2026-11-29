const nomes = ["Edmilson", "Lívia", "Paolla", "Lara", "Bart"];

export default function Home() {
  return (
    <ul className="space-y-4 text-center text-6xl font-bold uppercase">
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
