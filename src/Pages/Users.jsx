import React from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'

function Users() {
    return (
        <div className='wrapper'>
            <Header />
            <Aside />
            <UsersContent />
        </div>
    )
}

function UsersContent() {
    return (
        <>
            <main role="main" className="main-content">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="row">
                                {/* Small table */}
                                <div className="col-md-12 my-4">
                                    <h2 className="h4 mb-1">Users</h2>
                                    <div className="card shadow">
                                        <div className="card-body">
                                            {/* table */}
                                            <table className="table table-borderless table-hover">
                                                <thead>
                                                    <tr>

                                                        <th>ID</th>
                                                        <th>User</th>
                                                        <th>Company</th>
                                                        <th>Contact</th>
                                                        <th className="w-25">Bio</th>
                                                        <th>Date</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>

                                                        <td>
                                                            <div className="avatar avatar-md">
                                                                <img src="./assets/avatars/face-3.jpg" alt="..." className="avatar-img rounded-circle" />
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <p className="mb-0 text-muted"><strong>Brown, Asher D.</strong></p>
                                                            <small className="mb-0 text-muted">2474</small>
                                                        </td>
                                                        <td>
                                                            <p className="mb-0 text-muted">Accumsan Consulting</p>
                                                            <small className="mb-0 text-muted">Ap #331-7123 Lobortis Avenue</small>
                                                        </td>
                                                        <td>
                                                            <p className="mb-0 text-muted"><a href="#" className="text-muted">(958) 421-0798</a></p>
                                                            <small className="mb-0 text-muted">Nigeria</small>
                                                        </td>
                                                        <td className="w-25"><small className="text-muted"> Egestas integer eget aliquet nibh praesent. In hac habitasse platea dictumst quisque sagittis purus.</small></td>
                                                        <td className="text-muted">13/09/2020</td>
                                                        <td><button className="btn btn-sm dropdown-toggle more-horizontal" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <span className="text-muted sr-only">Action</span>
                                                        </button>
                                                            <div className="dropdown-menu dropdown-menu-right">
                                                                <a className="dropdown-item" href="#">Edit</a>
                                                                <a className="dropdown-item" href="#">Remove</a>
                                                                <a className="dropdown-item" href="#">Assign</a>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div> {/* customized table */}
                            </div> {/* end section */}
                        </div> {/* .col-12 */}
                    </div> {/* .row */}
                </div>
            </main>
        </>
    )
}

export default Users
