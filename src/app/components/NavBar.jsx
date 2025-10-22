import Link from "next/link";
import React from "react";
import SignIn from "./Signin";
import { SignOut } from "./Signout";

import { useSession } from "next-auth/react";
export default function NavBar() {
  const { data: session } = useSession();
  if (session) {
    return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Todos
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" href="/">
                  All todos
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/mytodos">
                  my Todos
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/mytodos/addTodo">
                  Add Todo
                </Link>
              </li>
              <li className="nav-item">
                <SignOut />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  } else {
    return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Todos
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" href="/">
                  All todos
                </Link>
              </li>
              <li className="nav-item">
                <SignIn />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}
