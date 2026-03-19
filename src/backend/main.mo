import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";

actor {
  module Service {
    public type Category = {
      #Cleaning;
      #Chimney;
      #Sofa;
    };

    public type Id = Nat;
    public type Service = {
      id : Id;
      name : Text;
      description : Text;
      category : Category;
      basePrice : Float;
      durationMinutes : Nat;
      isActive : Bool;
    };

    public func compare(service1 : Service, service2 : Service) : Order.Order {
      Nat.compare(service1.id, service2.id);
    };
  };

  module Customer {
    public type Id = Nat;
    public type Customer = {
      id : Id;
      name : Text;
      phone : Text;
      email : Text;
      address : Text;
      createdAt : Int;
    };
  };

  module Worker {
    public type Id = Nat;
    public type Worker = {
      id : Id;
      name : Text;
      phone : Text;
      specialty : Text;
      status : {
        #Available;
        #Busy;
        #Offline;
      };
      joinedAt : Int;
      totalJobsDone : Nat;
    };

    public func compareByStatus(booking1 : Worker, booking2 : Worker) : Order.Order {
      Nat.compare(booking1.id, booking2.id);
    };
  };

  module Booking {
    public type Id = Nat;
    public type Booking = {
      id : Id;
      customerId : Customer.Id;
      serviceId : Service.Id;
      workerId : ?Worker.Id;
      scheduledAt : Int;
      status : {
        #Pending;
        #Assigned;
        #InProgress;
        #Completed;
        #Cancelled;
      };
      address : Text;
      totalAmount : Float;
      commission : Float;
      notes : Text;
    };

    public func compareByStatus(booking1 : Booking, booking2 : Booking) : Order.Order {
      return Nat.compare(booking1.id, booking2.id);
    };
  };

  type Service = Service.Service;
  type Customer = Customer.Customer;
  type Worker = Worker.Worker;
  type Booking = Booking.Booking;

  var nextServiceId = 1;
  var nextCustomerId = 1;
  var nextWorkerId = 1;
  var nextBookingId = 1;

  let services = Map.empty<Service.Id, Service>();
  let customers = Map.empty<Customer.Id, Customer>();
  let workers = Map.empty<Worker.Id, Worker>();
  let bookings = Map.empty<Booking.Id, Booking>();

  public shared ({ caller }) func createService(name : Text, description : Text, category : Service.Category, basePrice : Float, durationMinutes : Nat) : async Service.Id {
    let service : Service = {
      id = nextServiceId;
      name;
      description;
      category;
      basePrice;
      durationMinutes;
      isActive = true;
    };
    services.add(nextServiceId, service);
    nextServiceId += 1;
    service.id;
  };

  public shared ({ caller }) func createCustomer(name : Text, phone : Text, email : Text, address : Text) : async Customer.Id {
    let customer : Customer = {
      id = nextCustomerId;
      name;
      phone;
      email;
      address;
      createdAt = Time.now();
    };
    customers.add(nextCustomerId, customer);
    nextCustomerId += 1;
    customer.id;
  };

  public shared ({ caller }) func createWorker(name : Text, phone : Text, specialty : Text) : async Worker.Id {
    let worker : Worker = {
      id = nextWorkerId;
      name;
      phone;
      specialty;
      status = #Available;
      joinedAt = Time.now();
      totalJobsDone = 0;
    };
    workers.add(nextWorkerId, worker);
    nextWorkerId += 1;
    worker.id;
  };

  public shared ({ caller }) func createBooking(customerId : Customer.Id, serviceId : Service.Id, scheduledAt : Int, address : Text, totalAmount : Float, notes : Text) : async Booking.Id {
    let booking : Booking = {
      id = nextBookingId;
      customerId;
      serviceId;
      workerId = null;
      scheduledAt;
      status = #Pending;
      address;
      totalAmount;
      commission = totalAmount * 0.15;
      notes;
    };
    bookings.add(nextBookingId, booking);
    nextBookingId += 1;
    booking.id;
  };

  public query ({ caller }) func getBookingsByStatus(status : { #Pending; #Assigned; #InProgress; #Completed; #Cancelled }) : async [Booking] {
    bookings.values().toArray().filter(func(b) { b.status == status }).sort(Booking.compareByStatus);
  };

  public query ({ caller }) func getWorkersByStatus(status : { #Available; #Busy; #Offline }) : async [Worker] {
    workers.values().toArray().filter(func(w) { w.status == status }).sort(Worker.compareByStatus);
  };

  public query ({ caller }) func getService(id : Service.Id) : async Service {
    switch (services.get(id)) {
      case (null) { Runtime.trap("Service not found") };
      case (?service) { service };
    };
  };

  public query ({ caller }) func getCustomer(id : Customer.Id) : async Customer {
    switch (customers.get(id)) {
      case (null) { Runtime.trap("Customer not found") };
      case (?customer) { customer };
    };
  };

  public query ({ caller }) func getWorker(id : Worker.Id) : async Worker {
    switch (workers.get(id)) {
      case (null) { Runtime.trap("Worker not found") };
      case (?worker) { worker };
    };
  };

  public query ({ caller }) func getBooking(id : Booking.Id) : async Booking {
    switch (bookings.get(id)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };
  };
};
