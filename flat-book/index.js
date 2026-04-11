// DATA (given)
const bookStore = {
  name: 'Flatbooks Technical Books',
  books: [
    {
      id: 1,
      title: 'Eloquent JavaScript: A Modern Introduction to Programming',
      author: 'Marjin Haverbeke',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51IKycqTPUL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg',
    },
    {
      id: 2,
      title: 'JavaScript & JQuery: Interactive Front-End Web Development',
      author: 'Jon Duckett',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/31SRWF+LkKL._SX398_BO1,204,203,200_.jpg'
    },
    {
      id: 3,
      title: 'JavaScript: The Good Parts',
      author: 'Douglas Crockford',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/5131OWtQRaL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg',
    },
    {
      id: 4,
      title: 'JavaScript: The Definitive Guide',
      author: 'David Flanagan',
      imageUrl: "https://images-na.ssl-images-amazon.com/images/I/51wijnc-Y8L._SX379_BO1,204,203,200_.jpg"
    },
    {
      id: 5,
      title: 'You Do not Know JS',
      author: 'Kyle Simpson',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/41T5H8u7fUL._SX331_BO1,204,203,200_.jpg'
    },
    {
      id: 6,
      title: 'Cracking the Coding Interview',
      author: 'Gayle Laakmann McDowell',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/41oYsXjLvZL._SY344_BO1,204,203,200_.jpg'
    }
  ]
};

// 1. Update header
const header = document.querySelector("#header");
header.innerHTML = 'Flatbooks <span>Technical Books</span>';

// 2. Remove default example book
const oldBook = document.querySelector("#delete-this");
if (oldBook) {
  oldBook.remove();
}

// 3. Select book list
const bookList = document.querySelector("#book-list");

// 4. Loop through books and create elements
bookStore.books.forEach(function(book) {

  // Create elements
  const bookContainer = document.createElement("li");
  bookContainer.className = "list-li";

  const bookTitle = document.createElement("h3");
  const bookAuthor = document.createElement("p");
  const bookImage = document.createElement("img");

  // Add content
  bookTitle.textContent = book.title;
  bookAuthor.textContent = book.author;
  bookImage.setAttribute("src", book.imageUrl);

  // Append elements
  bookContainer.appendChild(bookTitle);
  bookContainer.appendChild(bookAuthor);
  bookContainer.appendChild(bookImage);

  // Add to DOM
  bookList.appendChild(bookContainer);
});