import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView } from 'react-native';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseCard from './components/CourseCard';
import BottomMenu from './components/BottomMenu';

const COURSES = [
  { id: 1, icon: '📱', title: 'React Native', color: '#b9a6ff', lessons: ['Component', 'Style', 'State', 'Danh sách'], done: [0, 1] },
  { id: 2, icon: '🟢', title: 'Node.js', color: '#7ee8c1', lessons: ['Module', 'File System', 'HTTP', 'Express'], done: [0, 1, 2] },
  { id: 3, icon: '🗄️', title: 'Cơ sở dữ liệu', color: '#ffd166', lessons: ['MongoDB', 'Thêm và xóa', 'Truy vấn', 'Lookup'], done: [0] },
];
const NEWS = ['Hạn nộp bài React Native sắp đến', 'Nhớ cập nhật Readme trên GitHub', 'Bài Express đã được giao'];
const box = { backgroundColor: '#201d2f', borderRadius: 18, padding: 16 };
const white = { color: '#fff', fontSize: 16 };

export default function App() {
  const [tab, setTab] = useState('Trang chủ');
  const [courses, setCourses] = useState(COURSES);
  const [selected, setSelected] = useState(null);
  const [read, setRead] = useState([]);
  const [search, setSearch] = useState('');
  const [student, setStudent] = useState({ name: 'Nguyễn Anh Kiệt', id: '', major: 'CNTT' });

  const percent = (c) => Math.round((c.done.length / c.lessons.length) * 100);
  const finished = courses.filter((c) => percent(c) === 100).length;
  const average = Math.round(courses.reduce((sum, c) => sum + percent(c), 0) / courses.length);
  const course = courses.find((c) => c.id === selected);

  const toggle = (i) =>
    setCourses(courses.map((c) => c.id !== selected ? c
      : { ...c, done: c.done.includes(i) ? c.done.filter((x) => x !== i) : [...c.done, i] }));
  const open = (id) => setSelected(id);
  const change = (name) => { setTab(name); setSelected(null); };
  const card = (c) => <CourseCard key={c.id} icon={c.icon} title={c.title} color={c.color} progress={percent(c)} onPress={() => open(c.id)} />;

  let page;
  if (course) {
    page = (
      <>
        <Pressable onPress={() => setSelected(null)}><Text style={{ color: '#7ee8c1' }}>‹ Quay lại</Text></Pressable>
        <Text style={[white, { fontSize: 22, fontWeight: 'bold' }]}>{course.icon} {course.title}: {percent(course)}%</Text>
        {course.lessons.map((lesson, i) => (
          <Pressable key={lesson} onPress={() => toggle(i)} style={box}>
            <Text style={white}>{course.done.includes(i) ? '✅' : '⭕'} Bài {i + 1}: {lesson}</Text>
          </Pressable>
        ))}
      </>
    );
  } else if (tab === 'Trang chủ') {
    page = (
      <>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <StatCard big label="Tiến độ chung" value={`${average}%`} color="#b9a6ff" />
          <StatCard label="Môn học" value={courses.length} color="#ffd166" />
          <StatCard label="Xong" value={finished} color="#7ee8c1" />
        </View>
        <Text style={[white, { fontWeight: 'bold' }]}>Học tiếp</Text>
        {courses.filter((c) => percent(c) < 100).map(card)}
      </>
    );
  } else if (tab === 'Môn học') {
    page = (
      <>
        <TextInput style={[box, white]} placeholder="🔍 Tìm môn học" placeholderTextColor="#807c99" value={search} onChangeText={setSearch} />
        {courses.filter((c) => c.title.toLowerCase().includes(search.toLowerCase())).map(card)}
      </>
    );
  } else if (tab === 'Thông báo') {
    page = NEWS.map((n, i) => (
      <Pressable key={n} onPress={() => !read.includes(i) && setRead([...read, i])} style={[box, { opacity: read.includes(i) ? 0.5 : 1 }]}>
        <Text style={white}>{read.includes(i) ? '✓' : '🔴'} {n}</Text>
      </Pressable>
    ));
  } else {
    page = [['name', 'Họ tên'], ['id', 'MSSV'], ['major', 'Ngành']].map(([key, label]) => (
      <View key={key} style={box}>
        <Text style={{ color: '#a5a1c2' }}>{label}</Text>
        <TextInput style={[white, { paddingVertical: 8 }]} value={student[key]} placeholder="Chạm để nhập" placeholderTextColor="#807c99"
          onChangeText={(v) => setStudent({ ...student, [key]: v })} />
      </View>
    ));
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#13111c' }}>
      <Header name={student.name} title={tab} subtitle={`Chào ${student.name}`} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20, gap: 12 }}>{page}</ScrollView>
      <BottomMenu active={tab} onChange={change} unread={NEWS.length - read.length} />
    </View>
  );
}