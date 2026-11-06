const nomes = ["Edmilson", "Lívia", "Paolla", "Lara", "Bart"];

export default function Home() {
  return (
    <ul className="text-center text-6xl font-bold uppercase space-y-4">
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
