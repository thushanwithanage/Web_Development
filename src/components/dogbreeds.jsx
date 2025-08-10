import React, { Component } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
import config from '../services/config.js';

class DogBreeds extends Component {
    state = {
        dogBreeds: [],
        currentPage: 0,
        totalPages: Math.ceil(172 / 10), // 172 breeds total, 10 breeds per page
        pageSize: 10
    };

    fetchData = async (page) => {
        try {
            console.log(`${config.dogapiUrl}`)
            const response = await axios.get(`${config.dogapiUrl}${this.state.pageSize}&page=${page}`);
            this.setState({
                dogBreeds: response.data,
                currentPage: page,
                totalPages: Math.ceil(172 / this.state.pageSize),
            });
        } catch (e) {
            toast.error("Error fetching the dog breeds data");
        }
    };

    componentDidMount() {
        this.fetchData(this.state.currentPage);
    }

    handlePageChange = (direction) => {
        const { currentPage } = this.state;
        const nextPage = direction === 'next' ? currentPage + 1 : currentPage - 1;
        if (nextPage >= 0 && nextPage < this.state.totalPages) {
            this.fetchData(nextPage);
        }
    };

    render() {
        const { dogBreeds, currentPage, totalPages } = this.state;

        return (
            <div className="container mt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="text-center">Dog Breeds List</h2>

                    <Link to="/plist">
                        <button className="btn btn-primary">
                            Pet List
                        </button>
                    </Link>
                </div>

                {dogBreeds.length > 0 ? (
                    <table className="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Bred For</th>
                                <th>Breed Group</th>
                                <th>Life Span</th>
                                <th>Temperament</th>
                                <th>Origin</th>
                                <th>Weight (Imperial)</th>
                                <th>Height (Imperial)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dogBreeds.map((dog) => (
                                <tr key={dog.id}>
                                    <td>{dog.name}</td>
                                    <td>{dog.bred_for}</td>
                                    <td>{dog.breed_group || 'N/A'}</td>
                                    <td>{dog.life_span}</td>
                                    <td>{dog.temperament}</td>
                                    <td>{dog.origin || 'N/A'}</td>
                                    <td>{dog.weight?.imperial || 'N/A'}</td>
                                    <td>{dog.height?.imperial || 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No data available</p>
                )}

                <div className="d-flex justify-content-between mt-4">
                    <button
                        className="btn btn-secondary"
                        onClick={() => this.handlePageChange('prev')}
                        disabled={currentPage === 0}
                    >
                        Previous
                    </button>
                    <span>Page {currentPage + 1} of {totalPages}</span>
                    <button
                        className="btn btn-secondary"
                        onClick={() => this.handlePageChange('next')}
                        disabled={currentPage === totalPages - 1}
                    >
                        Next
                    </button>
                </div>

                <ToastContainer />
            </div>
        );
    }
}

export default DogBreeds;