# Bài tập 9 - Ứng dụng Flashcard học từ vựng (FlashCardApp)

**Sinh viên:** Nguyễn Anh Kiệt  
**Lớp:** CĐ-CNTT18B  
**Bài 2:** Xây dựng giao diện ứng dụng với React Native

## 1. Link ứng dụng Expo

- Tên bài nộp: **FlashCardApp**
- Link: https://snack.expo.dev/@kiet06/flashcardapp

## 2. Mô tả ứng dụng

Ứng dụng học từ vựng tiếng Anh bằng flashcard, thiết kế theo phong cách **trang vở ô ly** của học sinh Việt Nam: nền giấy kẻ ô xanh nhạt có lề đỏ, chữ viết tay màu mực xanh, nghĩa tiếng Việt được tô bút dạ quang vàng, điểm số được khoanh bút đỏ như lời phê của thầy cô.

- Màn hình chọn bộ từ vựng có 4 bộ: Động vật, Đồ ăn, Du lịch, Công nghệ. Mỗi bộ có 10 từ và được vẽ thành một xấp thẻ xếp chồng.
- Màn hình học hiển thị một flashcard gồm từ tiếng Anh. Chạm vào thẻ để lật sang nghĩa tiếng Việt bằng hiệu ứng xoay 3D.
- Có nút "Quay lại" và "Tiếp theo" để chuyển thẻ.
- Thanh tiến độ là hàng ô vuông được tô dần, kèm số thẻ dạng `3/10`.
- Có nút "Đã nhớ" và "Cần ôn tập" để đánh giá từng thẻ.
- Khi học hết bộ từ, màn hình hoàn thành hiện hiệu ứng điểm được khoanh đỏ đóng xuống, ngôi sao hiện lần lượt và lời phê theo kết quả. Có thể ôn lại các thẻ chưa nhớ, học lại cả bộ hoặc chọn bộ khác.

**Kỹ thuật sử dụng:** Animated API (`Animated.Value`, `spring`, `timing`, `sequence`, `stagger`, `interpolate`), Flexbox, FlatList, props, useState, useEffect, useRef, Google Fonts (Patrick Hand, Be Vietnam Pro).

## 3. Cấu trúc project

```
FlashCardApp/
├── App.js                        # Tải font, chuyển giữa chọn bộ và học
├── data/
│   └── decks.js                  # 4 bộ từ vựng, mỗi bộ 10 thẻ
├── components/
│   ├── GridPaper.js              # Nền giấy ô ly và lề đỏ
│   ├── DeckCard.js               # Thẻ bộ từ vựng (xấp thẻ xếp chồng)
│   ├── Flashcard.js              # Thẻ lật hai mặt
│   ├── ProgressBar.js            # Tiến độ học
│   ├── StudyControls.js          # Nút Đã nhớ, Cần ôn tập, Quay lại, Tiếp theo
│   └── ResultSummary.js          # Màn hình kết quả
└── screens/
    ├── DeckSelectScreen.js       # Chọn bộ từ vựng
    └── StudyScreen.js            # Màn hình học
```

## 4. Luồng chuyển màn hình (App.js)

Ứng dụng chỉ có hai trạng thái, lưu bằng `useState`: chưa chọn bộ thì hiện màn hình chọn bộ, đã chọn thì hiện màn hình học. Font chữ được tải bằng `useFonts` trước khi hiển thị.

```jsx
const [deck, setDeck] = useState(null);
const [loaded, error] = useFonts({
  PatrickHand_400Regular,
  BeVietnamPro_400Regular,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
});

if (!loaded && !error) return null;

return (
  <View style={styles.container}>
    <GridPaper />
    {deck ? (
      <StudyScreen key={deck.id} deck={deck} onExit={() => setDeck(null)} />
    ) : (
      <DeckSelectScreen onSelect={setDeck} />
    )}
  </View>
);
```

## 5. Các màn hình và component

### 5.1. DeckSelectScreen (chọn bộ từ vựng)

Đầu trang giống bìa vở: họ tên, lớp và ngày hôm nay lấy từ `new Date()`. Danh sách bộ từ dùng `FlatList`, phần đầu trang đặt ở `ListHeaderComponent`.

```jsx
<FlatList
  data={DECKS}
  keyExtractor={(x) => x.id}
  ListHeaderComponent={header}
  contentContainerStyle={styles.list}
  renderItem={({ item }) => <DeckCard deck={item} onPress={() => onSelect(item)} />}
/>
```

Hình ảnh màn hình chọn bộ từ vựng:

![Chọn bộ từ vựng](images/1.chonbo.jpg)

### 5.2. Component DeckCard

Mỗi bộ từ được vẽ thành xấp thẻ gồm 3 tờ giấy xếp lệch nhau, tờ trên cùng có dải màu của bộ và từ đầu tiên của bộ. Nhận dữ liệu qua props `deck` và sự kiện `onPress`. Khi nhấn, tờ trên cùng nhấc lên và nghiêng nhẹ bằng `Animated.spring`.

```jsx
const lift = useRef(new Animated.Value(0)).current;
const to = (v) => Animated.spring(lift, { toValue: v, friction: 6, useNativeDriver: true }).start();
const translateY = lift.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
const rotate = lift.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-3deg'] });

<Pressable onPress={onPress} onPressIn={() => to(1)} onPressOut={() => to(0)} style={styles.row}>
  <View style={styles.stack}>
    <View style={[styles.sheet, { transform: [{ rotate: '8deg' }] }]} />
    <View style={[styles.sheet, { transform: [{ rotate: '-5deg' }] }]} />
    <Animated.View style={[styles.sheet, { transform: [{ translateY }, { rotate }] }]}>
      <View style={[styles.band, { backgroundColor: deck.color }]} />
      <Text style={styles.word}>{deck.cards[0].en}</Text>
    </Animated.View>
  </View>
  ...
</Pressable>
```

### 5.3. Component Flashcard (thẻ lật)

Thẻ có hai mặt đặt chồng lên nhau bằng `position: 'absolute'` và `backfaceVisibility: 'hidden'`. Một giá trị `flip` chạy từ 0 đến 1 bằng `Animated.timing`, được nội suy thành góc xoay `rotateY` cho từng mặt: mặt trước từ 0° đến 180°, mặt sau từ 180° đến 360°. Mặt tiếng Việt có thanh vàng phía sau chữ như bút dạ quang. Mỗi khi đổi thẻ, thẻ mới trượt vào từ bên phải nhờ giá trị `appear`.

```jsx
const flip = useRef(new Animated.Value(0)).current;
const appear = useRef(new Animated.Value(0)).current;
const [flipped, setFlipped] = useState(false);

useEffect(() => {
  flip.setValue(0);
  setFlipped(false);
  appear.setValue(0);
  Animated.spring(appear, { toValue: 1, friction: 7, useNativeDriver: true }).start();
}, [card.id]);

const handleFlip = () => {
  Animated.timing(flip, { toValue: flipped ? 0 : 1, duration: 550, useNativeDriver: true }).start();
  setFlipped(!flipped);
};

const frontRotate = flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
const backRotate = flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
```

```jsx
<Animated.View style={[styles.face, { transform: [{ perspective: 1000 }, { rotateY: frontRotate }] }]}>
  <Text style={styles.enWord}>{card.en}</Text>
</Animated.View>

<Animated.View style={[styles.face, { transform: [{ perspective: 1000 }, { rotateY: backRotate }] }]}>
  <View style={styles.hlWrap}>
    <View style={styles.hlBar} />
    <Text style={styles.viWord}>{card.vi}</Text>
  </View>
</Animated.View>
```

Hình ảnh thẻ ở mặt tiếng Anh (chưa lật):

![Mặt trước](images/2.matruoc.jpg)

Hình ảnh thẻ sau khi chạm để lật, hiện nghĩa tiếng Việt:

![Mặt sau](images/3.matsau.jpg)

### 5.4. Component ProgressBar

Tiến độ là hàng ô vuông, mỗi ô tương ứng một thẻ, kèm chữ `3/10`. Một giá trị `anim` chạy đến số thẻ hiện tại, mỗi ô nội suy độ mờ của lớp màu phủ nên các ô được tô dần mượt khi sang thẻ mới. Màu ô lấy từ màu của bộ từ vựng qua props `color`.

```jsx
const anim = useRef(new Animated.Value(0)).current;

useEffect(() => {
  Animated.timing(anim, { toValue: current, duration: 450, useNativeDriver: true }).start();
}, [current]);

<Text style={styles.count}>{current}/{total}</Text>
{Array.from({ length: total }, (_, i) => (
  <View key={i} style={styles.cell}>
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: color,
          opacity: anim.interpolate({ inputRange: [i, i + 1], outputRange: [0, 1], extrapolate: 'clamp' }),
        },
      ]}
    />
  </View>
))}
```

### 5.5. Component StudyControls

Hàng trên là hai nút đánh giá: "Cần ôn tập" (viền đỏ) và "Đã nhớ" (nền vàng, viền mực xanh). Hàng dưới là "Quay lại" và "Tiếp theo". Nút "Quay lại" bị làm mờ và vô hiệu ở thẻ đầu tiên, nút "Tiếp theo" đổi thành "Hoàn thành" ở thẻ cuối.

```jsx
<Pressable style={[styles.answer, styles.review]} onPress={onReview}>
  <Text style={[styles.answerText, { color: C.red }]}>Cần ôn tập</Text>
</Pressable>
<Pressable style={[styles.answer, styles.known]} onPress={onKnown}>
  <Text style={[styles.answerText, { color: C.ink }]}>Đã nhớ</Text>
</Pressable>

<Pressable onPress={onPrev} disabled={isFirst} style={[styles.nav, isFirst && { opacity: 0.35 }]}>
  <Text style={styles.navText}>‹ Quay lại</Text>
</Pressable>
<Pressable onPress={onNext} style={styles.nav}>
  <Text style={styles.navText}>{isLast ? 'Hoàn thành' : 'Tiếp theo ›'}</Text>
</Pressable>
```

### 5.6. StudyScreen (màn hình học)

Dùng `useState` lưu danh sách thẻ, vị trí thẻ hiện tại, kết quả từng thẻ và trạng thái đã học xong. Nhấn "Đã nhớ" hoặc "Cần ôn tập" sẽ ghi kết quả của thẻ rồi tự chuyển sang thẻ kế tiếp. Ở thẻ cuối, chuyển tiếp sẽ mở màn hình kết quả.

```jsx
const [cards, setCards] = useState(deck.cards);
const [index, setIndex] = useState(0);
const [results, setResults] = useState({});
const [finished, setFinished] = useState(false);

const goNext = () => (index < cards.length - 1 ? setIndex(index + 1) : setFinished(true));
const goPrev = () => index > 0 && setIndex(index - 1);
const mark = (status) => {
  setResults((r) => ({ ...r, [card.id]: status }));
  goNext();
};

const known = cards.filter((c) => results[c.id] === 'known').length;
```

### 5.7. Component ResultSummary (hiệu ứng hoàn thành)

Màn hình kết quả mô phỏng bài làm được chấm điểm. Hiệu ứng gồm:

- Điểm `4/10` được khoanh hai vòng bút đỏ, phóng từ lớn về nhỏ và nghiêng nhẹ như con dấu đóng xuống (`Animated.spring`).
- Sau đó lời phê hiện dần (`Animated.sequence` nối với `Animated.timing`).
- Các ngôi sao hiện lần lượt bằng `Animated.stagger`, số sao tính theo phần trăm đã nhớ.
- Lời phê thay đổi theo kết quả: từ 90% trở lên, từ 60% trở lên, còn lại.

```jsx
const stars = Math.round(percent / 20);
const remark =
  percent >= 90 ? 'Rất tốt! Em đã thuộc bài.'
  : percent >= 60 ? 'Khá. Ôn lại các từ còn quên nhé.'
  : 'Cần cố gắng. Học lại bộ này từ đầu.';

useEffect(() => {
  Animated.sequence([
    Animated.spring(slam, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }),
    Animated.timing(note, { toValue: 1, duration: 500, useNativeDriver: true }),
  ]).start();
  Animated.stagger(
    180,
    starAnims.map((a, i) =>
      i < stars ? Animated.spring(a, { toValue: 1, friction: 4, useNativeDriver: true }) : Animated.delay(0)
    )
  ).start();
}, []);

const scale = slam.interpolate({ inputRange: [0, 1], outputRange: [2.6, 1] });
const rotate = slam.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-6deg'] });
```

Có 3 nút ở cuối: "Ôn lại các từ chưa nhớ" (chỉ hiện khi còn từ chưa nhớ), "Học lại cả bộ" và "Chọn bộ khác".

```jsx
{weak > 0 && (
  <Pressable style={[styles.btn, { backgroundColor: C.red, borderColor: C.red }]} onPress={onReviewWeak}>
    <Text style={styles.btnText}>Ôn lại {weak} từ chưa nhớ</Text>
  </Pressable>
)}
```

Hình ảnh màn hình hoàn thành:

![Hoàn thành](images/4.hoanthanh.jpg)

## 6. Quy trình sử dụng và sự thay đổi giao diện

| Bước | Màn hình | Hình ảnh |
|---|---|---|
| 1 | Chọn một trong 4 bộ từ vựng | ![](images/1.chonbo.jpg) |
| 2 | Xem từ tiếng Anh, thanh tiến độ ở đầu màn hình | ![](images/2.matruoc.jpg) |
| 3 | Chạm vào thẻ để lật, xem nghĩa tiếng Việt | ![](images/3.matsau.png) |
| 4 | Nhấn Đã nhớ hoặc Cần ôn tập để chuyển thẻ, học hết bộ thì hiện kết quả | ![](images/4.hoanthanh.png) |
