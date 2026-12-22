import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "../hooks/useDebounce";
import { fetchUsers, setSearchterm } from "../redux/userSlice";

const UserList = () => {
  const { users, loading, error, searchTerm } = useSelector(
    (state) => state.users,
  );
  const dispatch = useDispatch();
  const debounce = useDebounce(searchTerm, 500);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filterUsers = useMemo(() => {
    return users.filter((user) => user.name.toLowerCase().includes(debounce.toLowerCase()))
  }, [users, debounce]);

  if (loading) {
    <div>Loading</div>;
  }

  if (error) {
    <div>Something went wrong</div>;
  }
  return (
    <div className="container py-5">
        <section className="content-card mx-auto">
      <input
        type="text"
        className="form-control form-control-lg"
        placeholder="Search name here"
        value={searchTerm}
        onChange={(e) => dispatch(setSearchterm(e.target.value))}
      />
      {
        filterUsers.length === 0 ? (
            <div className="m-3">No user found</div>
        ) : (
            <ul className="list-group list-group-flush m-3">
                  {filterUsers.map((user) => (
                    <li className="list-group-item todo-row px-0 d-flex" key={user.id}>
                      <span className="todo-text">{user.name}</span>
                    </li>
                  ))}
                </ul>
        )
      }
      </section>
    </div>
  );
};

export default UserList;
