namespace Task_Manager.Models
{
  public class priority
  {
    public int Id { get; set; }
    public string Name { get; set; }
    public ICollection<TaskToDo> Tasks { get; set; }
  }
}
