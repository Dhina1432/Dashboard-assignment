import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store";

export default function FilterBar() {
  const dispatch = useDispatch();
  const filter = useSelector((s) => s.kanban.filter);

  return (
    <div className="flex gap-4 mb-4">
      <label>
        Category:
        <select
          className="ml-2 border p-1 rounded"
          value={filter.category}
          onChange={(e) =>
            dispatch(setFilter({ ...filter, category: e.target.value }))
          }
        >
          <option>All</option>
          <option>General</option>
          <option>Design</option>
          <option>Dev</option>
        </select>
      </label>
    </div>
  );
}
