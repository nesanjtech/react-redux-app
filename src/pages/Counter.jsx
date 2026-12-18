import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../redux/counterSlice";
import PageHeader from "../components/PageHeader";

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <main className="container py-5">
      <PageHeader eyebrow="REDUX TOOLKIT" title="Counter" description="A simple example of reading and updating global Redux state." />
      <section className="content-card counter-card mx-auto text-center">
        <div className="eyebrow">CURRENT VALUE</div>
        <div className="counter-value" aria-live="polite">
          {count}
        </div>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <button
            className="btn btn-outline-success btn-lg px-4"
            disabled={count >= 50}
            onClick={() => dispatch(increment())}
          >
            {" "}
            ＋ Increment
          </button>
          <button
            className="btn btn-outline-primary btn-lg px-4"
            disabled={count < 1}
            onClick={() => dispatch(decrement())}
          >
            {" "}
            − Decrement
          </button>
          <button
            className="btn btn-outline-danger btn-lg px-4"
            disabled={count === 0}
            onClick={() => dispatch(reset())}
          >
            {" "}
            Reset
          </button>
        </div>
        <p className="text-secondary small mt-4 mb-0">
          Value of counter is stored in redux store
        </p>
      </section>
    </main>
  );
}
