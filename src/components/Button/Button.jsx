export default function Button(props) {
  return (
    <button className="border px-8 py-1 bg-green-500 hover:bg-green-600 active:bg-green-700 transition-all duration-300 hover:text-white/80 text-white font-bold rounded-md">
      {props.children}
    </button>
  );
}
