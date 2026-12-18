const make = (prefix, pairs) =>
  pairs.map(([en, vi], i) => ({ id: `${prefix}${i + 1}`, en, vi }));

export const DECKS = [
  {
    id: 'animals', title: 'Động vật', color: '#2E8B57',
    cards: make('a', [
      ['Dog', 'Con chó'], ['Cat', 'Con mèo'], ['Elephant', 'Con voi'], ['Tiger', 'Con hổ'],
      ['Rabbit', 'Con thỏ'], ['Monkey', 'Con khỉ'], ['Horse', 'Con ngựa'],
      ['Butterfly', 'Con bướm'], ['Dolphin', 'Cá heo'], ['Turtle', 'Con rùa'],
    ]),
  },
  {
    id: 'food', title: 'Đồ ăn', color: '#E8772E',
    cards: make('f', [
      ['Apple', 'Quả táo'], ['Bread', 'Bánh mì'], ['Rice', 'Cơm, gạo'], ['Chicken', 'Thịt gà'],
      ['Egg', 'Quả trứng'], ['Milk', 'Sữa'], ['Noodles', 'Mì, phở'],
      ['Fish', 'Con cá'], ['Coffee', 'Cà phê'], ['Banana', 'Quả chuối'],
    ]),
  },
  {
    id: 'travel', title: 'Du lịch', color: '#2F7FD1',
    cards: make('t', [
      ['Airport', 'Sân bay'], ['Passport', 'Hộ chiếu'], ['Ticket', 'Vé'], ['Luggage', 'Hành lý'],
      ['Hotel', 'Khách sạn'], ['Beach', 'Bãi biển'], ['Map', 'Bản đồ'],
      ['Tour guide', 'Hướng dẫn viên'], ['Souvenir', 'Quà lưu niệm'], ['Mountain', 'Ngọn núi'],
    ]),
  },
  {
    id: 'tech', title: 'Công nghệ', color: '#7B4FC4',
    cards: make('c', [
      ['Computer', 'Máy tính'], ['Keyboard', 'Bàn phím'], ['Mouse', 'Con chuột'], ['Software', 'Phần mềm'],
      ['Internet', 'Mạng internet'], ['Password', 'Mật khẩu'], ['Download', 'Tải xuống'],
      ['Battery', 'Pin'], ['Screen', 'Màn hình'], ['Application', 'Ứng dụng'],
    ]),
  },
];