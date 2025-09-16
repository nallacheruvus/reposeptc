module.exports.modd = function () {
    this.a = function () {
        console.log("First function");
    },
        this.b = () => {
            console.log("Arrow function exported");
        },
        this.Books = class {
            constructor(name, auth) {
                this.name = name;
                this.auth = auth;
            }
        },
        this.Emp = function (name, desig) {
            this.name = name;
            this.desig = desig;
        }
}