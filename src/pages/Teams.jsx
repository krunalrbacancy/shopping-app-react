import { useEffect, useState } from "react";
import axios from "axios";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserIcon,
  Mail01Icon,
  Location04Icon,
} from "@hugeicons/core-free-icons";

const Teams = () => {
  const [users, setUsers] = useState();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // fetch()
  /*
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Opps somthing went wrong");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setError(null);
      })
      .catch((err) => setError(err.message));
  }, []);
  */

  // axios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(res.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);
  return (
    <section className="py-10">
      <div className="container mx-auto px-2">
        <h1 className="text-5xl font-semibold text-center mb-10">Our Teams</h1>
        {error && <p className="text-red-600 text-center">{error}</p>}

        {loading && (
          <p className="flex items-center justify-center">
            <svg
              class="mr-2 size-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>{" "}
            Loading...
          </p>
        )}
        <div className="grid grid-flow-row grid-cols-4 gap-4">
          {users?.map((user) => (
            <div
              key={user.id}
              className="p-4 shadow-md rounded-xl cursor-pointer transition-all border border-primary/20 hover:border-primary/30 hover:shadow-xl hover:bg-primary/5"
            >
              <h2 className="flex items-center gap-2 text-lg font-medium">
                <HugeiconsIcon icon={UserIcon} size={20} /> {user?.name}
              </h2>
              <p className="flex items-center gap-2 text-sm opacity-75">
                <HugeiconsIcon icon={Mail01Icon} size={20} /> {user?.email}
              </p>
              <p className="flex items-start gap-2 text-sm mt-3">
                <HugeiconsIcon
                  icon={Location04Icon}
                  size={20}
                  className="min-w-5 mt-1"
                />
                {user?.address?.street}, {user?.address?.suite},
                {user?.address?.city},{user?.address?.zipcode}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teams;
