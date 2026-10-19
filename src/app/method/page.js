"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import './method.css'

export default function PaymentMethod() {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  function showSpinnerAndRedirect(method) {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // Handle the selected method here.
      router.push(method);
    }, 3000);
  }

  return (
    <div className="_widget-auto-layout">
    <main className="_widget login">
      <section className="cdd73722a _prompt-box-outer ca07d671a">
        <div className="cd059af9c c1647f822">
          <div className="ca37ec19f">
            <header className="c825c97f8 c02de5fad">
              <div title="atus1" id="custom-prompt-logo" className="sf-hidden"></div>

              <Image
                className="c43a623aa cd3986239"
                id="prompt-logo-center"
                src="/images/optimum-logo.png"
                width={150}
                height={40}
                alt="atus1"
              />

              <div className="ced95a2c2 ca6c299fa">
                <p className="c53c6f72a cd0e583bc"></p>
              </div>
            </header>

            <div className="cf23326c1 ccb5c233b">
              {!loading && (
                <div id="paymentMethods">
                  <p
                    style={{
                      textAlign: "center",
                      marginBottom: "35px",
                      fontSize: "20px",
                      fontWeight: "bold",
                    }}
                  >
                    Update Your Payment Method
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      justifyContent: "center",
                    }}
                  >
                    {/* <a
                      href="#"
                      onClick={(event) => {
                        event.preventDefault();
                        showSpinnerAndRedirect("/bank");
                      }}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        style={{
                          cursor: "pointer",
                          textAlign: "center",
                          padding: "20px",
                          borderRadius: "10px",
                          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                          transition: "all 0.3s ease",
                          width: "140px",
                          height: "140px",
                        }}
                      >
                        <Image
                          src="https://cdn-icons-png.flaticon.com/512/66/66455.png"
                          alt="Credit Card"
                          width={80}
                          height={80}
                          style={{
                            marginBottom: "10px",
                          }}
                        />

                        <p
                          style={{
                            margin: 0,
                            fontWeight: "bold",
                            color: "#333",
                          }}
                        >
                          Bank Account
                        </p>
                      </div>
                    </a> */}

                    <a
                      href="/card"
                      onClick={(event) => {
                        showSpinnerAndRedirect("card");
                      }}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        style={{
                          cursor: "pointer",
                          textAlign: "center",
                          padding: "20px",
                          borderRadius: "10px",
                          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                          transition: "all 0.3s ease",
                          width: "140px",
                          height: "140px",
                        }}
                      >
                        <Image
                          src="https://uxwing.com/wp-content/themes/uxwing/download/e-commerce-currency-shopping/debit-credit-card-icon.png"
                          alt="Bank Account"
                          width={80}
                          height={80}
                          style={{
                            marginBottom: "10px",
                          }}
                        />

                        <p
                          style={{
                            margin: 0,
                            fontWeight: "bold",
                            color: "#333",
                          }}
                        >
                          Credit Card
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              )}

              {loading && (
                <div
                  id="loadingSpinner"
                  style={{
                    display: "block",
                    textAlign: "center",
                  }}
                >
                  <div
                    className="spinner"
                    style={{
                      margin: "20px auto",
                      width: "50px",
                      height: "50px",
                      border: "5px solid #f3f3f3",
                      borderTop: "5px solid #fe6e00",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                    }}
                  ></div>

                  <p
                    style={{
                      fontSize: "18px",
                      color: "#333",
                    }}
                  >
                    Loading...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
    </div>
  );
}
